import { supabase } from "../lib/supabase";
import { SITE_IMAGE_BUCKET } from "../lib/supabaseConfig";

const MAX_SOURCE_BYTES = 15 * 1024 * 1024;
const MAX_EDGE = 2400;
const WEBP_QUALITY = 0.86;

const MIME_BY_EXTENSION: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  heic: "image/heic",
  heif: "image/heif",
};

const EXTENSION_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

const ACCEPTED_TYPES = new Set([
  ...Object.keys(EXTENSION_BY_MIME),
  "image/heic",
  "image/heif",
]);

const UPLOADABLE_TYPES = new Set(Object.keys(EXTENSION_BY_MIME));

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

type DecodedImage = {
  source: CanvasImageSource;
  width: number;
  height: number;
  release: () => void;
};

function resolveType(file: File) {
  const declared = file.type.trim().toLowerCase();
  if (declared === "image/jpg") return "image/jpeg";
  if (ACCEPTED_TYPES.has(declared)) return declared;

  // Some Android pickers return an empty or generic MIME type. The extension
  // is the only reliable signal in that case.
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  return MIME_BY_EXTENSION[extension] ?? declared;
}

function originalImage(file: File, contentType: string): PreparedImage {
  return {
    blob: file,
    contentType,
    extension: EXTENSION_BY_MIME[contentType] ?? file.name.split(".").pop()?.toLowerCase() ?? "jpg",
    width: null,
    height: null,
  };
}

/**
 * Decode with createImageBitmap first, then fall back to an <img> element.
 * iOS Safari can display HEIC/HEIF photos through <img> even where
 * createImageBitmap refuses them, which is the common iPhone upload path.
 */
async function decodeImage(file: File): Promise<DecodedImage> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      if (bitmap.width > 0 && bitmap.height > 0) {
        return {
          source: bitmap,
          width: bitmap.width,
          height: bitmap.height,
          release: () => bitmap.close(),
        };
      }
      bitmap.close();
    } catch {
      // Fall through to the image element decoder below.
    }
  }

  const objectUrl = URL.createObjectURL(file);
  const image = new Image();
  image.decoding = "async";

  try {
    await new Promise<void>((resolve, reject) => {
      // A corrupt or half-copied camera file can leave the decoder pending.
      // Fail within a bounded time so the upload button never stays stuck.
      const timer = window.setTimeout(() => {
        reject(new Error("The browser took too long to read this image."));
      }, 20000);

      image.onload = () => {
        window.clearTimeout(timer);
        resolve();
      };
      image.onerror = () => {
        window.clearTimeout(timer);
        reject(new Error("The browser could not decode this image."));
      };
      image.src = objectUrl;
    });

    if (!image.naturalWidth || !image.naturalHeight) {
      throw new Error("The browser could not decode this image.");
    }

    return {
      source: image,
      width: image.naturalWidth,
      height: image.naturalHeight,
      release: () => URL.revokeObjectURL(objectUrl),
    };
  } catch (error) {
    URL.revokeObjectURL(objectUrl);
    throw error;
  }
}

function encodeCanvas(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob | null>((resolve) => {
    try {
      canvas.toBlob((blob) => resolve(blob), type, quality);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Downscale and re-encode photos in the browser before upload. The site itself
 * remains fast even if an editor drops a 12 MP camera file into the studio.
 *
 * HEIC/HEIF is decoded to a canvas and uploaded as WebP/JPEG. Some browsers
 * cannot encode WebP, so JPEG is used as a fallback. The raw file is only
 * uploaded when the browser cannot decode it and its format is already
 * accepted by the Storage bucket.
 */
async function prepareImage(file: File): Promise<PreparedImage> {
  const sourceType = resolveType(file);

  if (!ACCEPTED_TYPES.has(sourceType)) {
    throw new Error("Use a JPG, PNG, WebP, AVIF, HEIC or HEIF photo.");
  }

  if (file.size > MAX_SOURCE_BYTES) {
    throw new Error(
      "The source photo must be 15 MB or smaller. Choose a smaller image or lower the camera resolution.",
    );
  }

  let decoded: DecodedImage | null = null;

  try {
    decoded = await decodeImage(file);
  } catch {
    decoded = null;
  }

  if (!decoded) {
    if (UPLOADABLE_TYPES.has(sourceType)) {
      return originalImage(file, sourceType);
    }

    throw new Error(
      "This browser could not read that HEIC/HEIF photo. On iPhone, choose a JPG/PNG or set Camera → Formats → Most Compatible. On Android, export the photo as JPG first.",
    );
  }

  try {
    const scale = Math.min(1, MAX_EDGE / Math.max(decoded.width, decoded.height));
    const width = Math.max(1, Math.round(decoded.width * scale));
    const height = Math.max(1, Math.round(decoded.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    if (!context) {
      if (UPLOADABLE_TYPES.has(sourceType)) return originalImage(file, sourceType);
      throw new Error("This browser could not prepare that photo. Try a JPG or PNG.");
    }

    context.imageSmoothingQuality = "high";
    context.drawImage(decoded.source, 0, 0, width, height);

    let blob = await encodeCanvas(canvas, "image/webp", WEBP_QUALITY);
    if (!blob || blob.type !== "image/webp") {
      const jpeg = await encodeCanvas(canvas, "image/jpeg", 0.9);
      if (jpeg) blob = jpeg;
    }

    if (!blob || blob.size === 0) {
      if (UPLOADABLE_TYPES.has(sourceType)) return originalImage(file, sourceType);
      throw new Error("The photo could not be converted. Try a JPG or PNG.");
    }

    if (blob.size >= file.size && sourceType === "image/webp" && scale === 1) {
      return {
        blob: file,
        contentType: sourceType,
        extension: "webp",
        width: decoded.width,
        height: decoded.height,
      };
    }

    const contentType = UPLOADABLE_TYPES.has(blob.type) ? blob.type : "image/jpeg";

    return {
      blob,
      contentType,
      extension: EXTENSION_BY_MIME[contentType] ?? "jpg",
      width,
      height,
    };
  } finally {
    decoded.release();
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
