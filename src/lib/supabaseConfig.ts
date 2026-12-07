/**
 * Supabase configuration.
 *
 * The public site and the content studio share one project. Table, row and
 * bucket names are kept here so they can be changed without touching the UI.
 * See README.md > Admin content studio for the SQL and setup steps.
 */

const env = import.meta.env;

function cleanUrl(value: string | undefined) {
  const raw = (value ?? "").trim();
  if (!raw) return "";

  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.toString().replace(/\/$/, "");
  } catch {
    // A malformed VITE_SUPABASE_URL should show the setup screen, not crash
    // the public website at module evaluation.
    return "";
  }
}

export const SUPABASE_URL = cleanUrl(env.VITE_SUPABASE_URL);
export const SUPABASE_ANON_KEY = (env.VITE_SUPABASE_ANON_KEY ?? "").trim();

export const hasSupabaseConfig =
  SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;

export const SITE_CONTENT_TABLE = "site_content";
export const SITE_CONTENT_ROW_ID = "main";
export const SITE_IMAGE_BUCKET = "site-images";
export const SITE_ADMIN_RPC = "is_site_admin";
