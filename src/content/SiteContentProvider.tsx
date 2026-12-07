import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { site, type SiteContent } from "../data/site";
import { applyStoredContent } from "../lib/contentMerge";
import { ScrollTrigger } from "../lib/gsap";
import { hasSupabaseConfig } from "../lib/supabaseConfig";

const SiteContentContext = createContext<SiteContent>(site);

/**
 * Starts with the content in src/data/site.ts, then replaces it with the row
 * saved in Supabase. If Supabase is not configured, unreachable or empty, the
 * site simply keeps working from its local defaults.
 */
export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(site);

  useEffect(() => {
    if (!hasSupabaseConfig) return;

    let cancelled = false;
    let refreshTimer: number | undefined;

    import("../lib/publicContent")
      .then(async ({ fetchPublishedContent }) => {
        const stored = await fetchPublishedContent();
        if (!cancelled && stored) {
          setContent(applyStoredContent(stored));
          // Stored copy can be longer or shorter than the defaults, which
          // moves every section boundary. Re-measure after React paints.
          refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 80);
        }
      })
      .catch((error: unknown) => {
        console.warn(
          "[HIKADO] Supabase content could not be loaded; using local defaults.",
          error,
        );
      });

    return () => {
      cancelled = true;
      if (refreshTimer !== undefined) window.clearTimeout(refreshTimer);
    };
  }, []);

  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
