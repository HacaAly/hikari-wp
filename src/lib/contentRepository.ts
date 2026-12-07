import type { EditableSiteContent } from "../data/site";
import { supabase } from "./supabase";
import {
  SITE_ADMIN_RPC,
  SITE_CONTENT_ROW_ID,
  SITE_CONTENT_TABLE,
} from "./supabaseConfig";

export type StoredSiteContent = {
  content: unknown | null;
  updatedAt: string | null;
};

export async function fetchStoredContent(): Promise<StoredSiteContent | null> {
  if (!supabase) throw new Error("Supabase is not configured.");

  const { data, error } = await supabase
    .from(SITE_CONTENT_TABLE)
    .select("content, updated_at")
    .eq("id", SITE_CONTENT_ROW_ID)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    content: data.content ?? null,
    updatedAt: (data as { updated_at?: string | null }).updated_at ?? null,
  };
}

export async function saveStoredContent(
  content: EditableSiteContent,
  userId: string,
): Promise<string> {
  if (!supabase) throw new Error("Supabase is not configured.");

  const savedAt = new Date().toISOString();
  const { data, error } = await supabase
    .from(SITE_CONTENT_TABLE)
    .upsert(
      {
        id: SITE_CONTENT_ROW_ID,
        content,
        updated_at: savedAt,
        updated_by: userId,
      },
      { onConflict: "id" },
    )
    .select("updated_at")
    .single();

  if (error) throw error;

  return (data as { updated_at?: string | null } | null)?.updated_at ?? savedAt;
}

export async function checkIsSiteAdmin(): Promise<boolean> {
  if (!supabase) return false;
  const { data, error } = await supabase.rpc(SITE_ADMIN_RPC);
  if (error) throw error;
  return data === true;
}
