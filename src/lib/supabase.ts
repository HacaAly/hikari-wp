import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  hasSupabaseConfig,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from "./supabaseConfig";

/**
 * `null` means the build has not been connected to Supabase yet. The public
 * site then uses the content in src/data/site.ts, and /admin shows setup
 * instructions instead of a broken login screen.
 */
export const supabase: SupabaseClient | null = hasSupabaseConfig
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
