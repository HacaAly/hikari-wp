import { supabase } from "../lib/supabase";
import { SITE_IMAGE_BUCKET } from "../lib/supabaseConfig";

const MAX_SOURCE_BYTES = 15 * 1024 * 1024;
const MAX_EDGE = 2400;
const WEBP_QUALITY = 0.86;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export type UploadedSiteImage = {
  url: string;
  bytes: number;
  originalBytes: number;
  width: number | null;
  height: number | null;
};

type PreparedImage = {
  blob: Blob;
  contentType: string;
  extension: string;
  width: number | null;
  height: number | null;
};

function originalImage(file: File): PreparedImage {
  const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
  return {
    blob: file,
    contentType: file.type,
    extension,
    width: null,
    height: null,
  };
}

/**
 * Downscale and re-encode photos in the browser before upload. The site itself
 * remains fast even if an editor drops a 12 MB camera file into the studio.
 */
async function prepareImage(file: File): Promise<PreparedImage> {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error("Use a JPG, PNG, WebP or AVIF image.");
  }

  if (file.size > MAX_SOURCE_BYTES) {
    throw new Error("The source image must be 15 MB or smaller.");
  }

  if (typeof createImageBitmap !== "function") {
    return originalImage(file);
  }

  let bitmap: ImageBitmap | null = null;

  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return originalImage(file);
  }

  try {
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    if (!context) return originalImage(file);

    context.imageSmoothingQuality = "high";
    context.drawImage(bitmap, 0, 0, width, height);

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/webp", WEBP_QUALITY);
    });

    if (!blob) return originalImage(file);
    if (blob.size >= file.size && file.type === "image/webp") {
      return {
        blob: file,
        contentType: file.type,
        extension: "webp",
        width: bitmap.width,
        height: bitmap.height,
      };
    }

    return {
      blob,
      contentType: "image/webp",
      extension: "webp",
      width,
      height,
    };
  } finally {
    bitmap.close();
  }
}

function randomName() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function safeFolder(folder: string) {
  return folder.replace(/[^a-z0-9-]/gi, "").slice(0, 40) || "uploads";
}

export async function uploadSiteImage(
  file: File,
  folder: string,
): Promise<UploadedSiteImage> {
  if (!supabase) {
    throw new Error("Connect Supabase before uploading images.");
  }

  const prepared = await prepareImage(file);
  const path = `uploads/${safeFolder(folder)}/${Date.now()}-${randomName()}.${prepared.extension}`;

  const { error } = await supabase.storage
    .from(SITE_IMAGE_BUCKET)
    .upload(path, prepared.blob, {
      cacheControl: "31536000",
      contentType: prepared.contentType,
      upsert: false,
    });

  if (error) {
    throw new Error(
      `${error.message} Check that the "${SITE_IMAGE_BUCKET}" bucket and its storage policies exist (README: Admin content studio).`,
    );
  }

  const { data } = supabase.storage.from(SITE_IMAGE_BUCKET).getPublicUrl(path);

  return {
    url: data.publicUrl,
    bytes: prepared.blob.size,
    originalBytes: file.size,
    width: prepared.width,
    height: prepared.height,
  };
}
