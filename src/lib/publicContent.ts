import {
  SITE_CONTENT_ROW_ID,
  SITE_CONTENT_TABLE,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from "./supabaseConfig";

/**
 * Public read of the published content row.
 *
 * Deliberately a plain REST request: visitors need one JSON object, not the
 * Supabase SDK. The row is protected by a public select policy; writes still
 * require the admin session and the SDK in /admin.
 */
export async function fetchPublishedContent(): Promise<unknown | null> {
  const query = new URLSearchParams({
    select: "content",
    id: `eq.${SITE_CONTENT_ROW_ID}`,
    limit: "1",
  });

  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/${SITE_CONTENT_TABLE}?${query.toString()}`,
    {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Accept: "application/json",
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Supabase returned ${response.status} while loading content.`);
  }

  const rows: unknown = await response.json();
  if (!Array.isArray(rows) || rows.length === 0) return null;

  const row: unknown = rows[0];
  if (typeof row !== "object" || row === null || !("content" in row)) return null;

  return (row as { content?: unknown }).content ?? null;
}
