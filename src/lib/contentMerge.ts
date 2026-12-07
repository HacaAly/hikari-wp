import {
  editableContent,
  site,
  type EditableSiteContent,
  type SiteContent,
} from "../data/site";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Merge stored JSON onto the current defaults, field by field.
 *
 * - Missing or null fields keep the default.
 * - Arrays (programs, gallery, paragraphs, …) are replaced as a whole so an
 *   editor can intentionally remove an item.
 * - Non-editable fields (name, navigation, structured metadata) always come
 *   from the code defaults.
 *
 * Kept free of Supabase imports so the public page can apply saved content
 * without downloading the admin SDK.
 */
function mergeValue(base: unknown, override: unknown): unknown {
  if (override === undefined || override === null) return base;

  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base;
  }

  if (isRecord(base)) {
    if (!isRecord(override)) return base;
    const merged: Record<string, unknown> = { ...base };
    Object.keys(base).forEach((key) => {
      merged[key] = mergeValue(base[key], override[key]);
    });
    return merged;
  }

  if (typeof base === "string") {
    return typeof override === "string" ? override : base;
  }

  if (typeof base === "boolean") {
    return typeof override === "boolean" ? override : base;
  }

  return base;
}

export function applyStoredContent(stored: unknown): SiteContent {
  const merged = mergeValue(editableContent(site), stored) as EditableSiteContent;
  return { ...site, ...merged };
}
