import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  LogOut,
  RefreshCw,
  Save,
} from "lucide-react";
import { editableContent, type EditableSiteContent } from "../data/site";
import { applyStoredContent } from "../lib/contentMerge";
import {
  checkIsSiteAdmin,
  fetchStoredContent,
  saveStoredContent,
} from "../lib/contentRepository";
import { supabase } from "../lib/supabase";
import { hasSupabaseConfig } from "../lib/supabaseConfig";
import {
  AdminBrand,
  LoginScreen,
  NotAuthorizedScreen,
  SetupScreen,
} from "./AccessScreens";
import { ContentEditor } from "./ContentEditor";
import { validateContent } from "./validation";
import "./admin.css";

type AccessState = "idle" | "checking" | "allowed" | "denied";

function errorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }
  return "An unexpected error occurred.";
}

function formatSavedAt(value: string | null) {
  if (!value) return "Not saved yet";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not saved yet";
  return new Intl.DateTimeFormat(undefined, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/** Admin-only document chrome: noindex, clear title and light browser UI. */
function useAdminChrome() {
  useEffect(() => {
    const previousTitle = document.title;
    const existing = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = existing?.getAttribute("content") ?? null;
    const robots = existing ?? document.createElement("meta");

    if (!existing) {
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    // Replace the public page's "index, follow" rather than adding a second,
    // conflicting robots tag that crawlers may read instead.
    robots.content = "noindex, nofollow";
    document.title = "Content Studio — HIKADO";
    document.body.classList.add("admin-active");

    return () => {
      document.title = previousTitle;
      document.body.classList.remove("admin-active");
      if (existing && previousRobots !== null) {
        existing.setAttribute("content", previousRobots);
      } else {
        robots.remove();
      }
    };
  }, []);
}

export default function AdminApp() {
  useAdminChrome();

  if (!hasSupabaseConfig || !supabase) {
    return <SetupScreen />;
  }

  return <AdminGate />;
}

function AdminGate() {
  const [session, setSession] = useState<Session | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [access, setAccess] = useState<AccessState>("idle");
  const [accessError, setAccessError] = useState<string | null>(null);

  useEffect(() => {
    const client = supabase;
    if (!client) return;

    let active = true;

    client.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        setSession(data.session);
        setInitializing(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setAccessError(errorMessage(error));
        setInitializing(false);
      });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setInitializing(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const userId = session?.user.id ?? null;

  useEffect(() => {
    if (!userId) {
      setAccess("idle");
      setAccessError(null);
      return;
    }

    let active = true;
    setAccess("checking");
    setAccessError(null);

    checkIsSiteAdmin()
      .then((allowed) => {
        if (!active) return;
        setAccess(allowed ? "allowed" : "denied");
      })
      .catch((error: unknown) => {
        if (!active) return;
        setAccess("denied");
        setAccessError(
          `${errorMessage(error)} Check that supabase/schema.sql has been run.`,
        );
      });

    return () => {
      active = false;
    };
  }, [userId]);

  const signOut = async () => {
    await supabase?.auth.signOut();
    setSession(null);
    setAccess("idle");
  };

  if (initializing) return <AdminLoading label="Checking session" />;

  if (!session) return <LoginScreen />;

  if (access === "idle" || access === "checking") {
    return <AdminLoading label="Verifying access" />;
  }

  if (access !== "allowed") {
    return (
      <NotAuthorizedScreen
        email={session.user.email ?? "Signed-in account"}
        error={accessError}
        onSignOut={() => void signOut()}
      />
    );
  }

  return (
    <ContentStudio
      session={session}
      onSignOut={signOut}
    />
  );
}

function AdminLoading({ label }: { label: string }) {
  return (
    <div className="admin-root" data-light="true">
      <div className="admin-topbar">
        <div className="admin-topbar-inner">
          <AdminBrand />
          <div className="admin-topbar-actions">
            <span className="admin-status">{label}</span>
          </div>
        </div>
      </div>
      <div className="admin-loading">
        <Loader2 size={18} className="admin-spin" aria-hidden="true" />
        {label}
      </div>
    </div>
  );
}

function ContentStudio({
  session,
  onSignOut,
}: {
  session: Session;
  onSignOut: () => Promise<void>;
}) {
  const [draft, setDraft] = useState<EditableSiteContent | null>(null);
  const [baseline, setBaseline] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [validationIssues, setValidationIssues] = useState<string[]>([]);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const dirty = draft !== null && JSON.stringify(draft) !== baseline;
  const saveRef = useRef<() => void>(() => {});

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(null);

    fetchStoredContent()
      .then((stored) => {
        if (!active) return;
        const content = editableContent(applyStoredContent(stored?.content ?? null));
        setDraft(content);
        setBaseline(JSON.stringify(content));
        setLastSavedAt(stored?.updatedAt ?? null);
        setLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setLoadError(errorMessage(error));
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const save = async () => {
    if (!draft || saving) return;

    const issues = validateContent(draft);
    if (issues.length > 0) {
      setValidationIssues(issues);
      setSaveError(null);
      setSaveNotice(null);
      return;
    }

    setSaving(true);
    setSaveError(null);
    setSaveNotice(null);
    setValidationIssues([]);

    try {
      const savedAt = await saveStoredContent(draft, session.user.id);
      setBaseline(JSON.stringify(draft));
      setLastSavedAt(savedAt);
      setSaveNotice(
        "Saved. The public site reads this version on its next page load.",
      );
    } catch (error) {
      setSaveError(
        `${errorMessage(error)} If this is a permissions error, confirm the RLS policies in README → Admin content studio.`,
      );
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    saveRef.current = () => {
      void save();
    };
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        saveRef.current();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!dirty) return;

    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const requestSignOut = async () => {
    if (
      dirty &&
      !window.confirm("You have unsaved changes. Sign out and discard them?")
    ) {
      return;
    }
    await onSignOut();
  };

  const handleDraftChange = (next: EditableSiteContent) => {
    setDraft(next);
    setSaveNotice(null);
    if (validationIssues.length > 0) setValidationIssues([]);
  };

  const status = saving
    ? "Saving…"
    : saveError
      ? "Save failed"
      : dirty
        ? "Unsaved changes"
        : lastSavedAt
          ? `Saved ${formatSavedAt(lastSavedAt)}`
          : "No changes yet";

  return (
    <div className="admin-root" data-light="true">
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <AdminBrand newTab />
          <div className="admin-topbar-actions">
            <span
              className="admin-status"
              data-dirty={dirty ? "true" : undefined}
              data-error={saveError ? "true" : undefined}
              title={
                lastSavedAt
                  ? `Last saved ${formatSavedAt(lastSavedAt)}`
                  : "This site is using the defaults in src/data/site.ts"
              }
            >
              {status}
            </span>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="admin-link"
              aria-label="View the public website (opens in a new tab)"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span className="admin-mobile-hide">View site</span>
            </a>

            <button
              type="button"
              className="admin-btn admin-btn-primary admin-btn-small"
              onClick={() => void save()}
              disabled={!draft || saving || !dirty}
            >
              {saving ? (
                <Loader2 size={15} className="admin-spin" aria-hidden="true" />
              ) : (
                <Save size={15} aria-hidden="true" />
              )}
              Save
              <span className="admin-save-shortcut" aria-hidden="true">
                Ctrl S
              </span>
            </button>

            <button
              type="button"
              className="admin-link"
              onClick={() => void requestSignOut()}
              aria-label="Sign out of the content studio"
            >
              <LogOut size={14} aria-hidden="true" />
              <span className="admin-mobile-hide">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      {loading && (
        <div className="admin-loading">
          <Loader2 size={18} className="admin-spin" aria-hidden="true" />
          Loading content
        </div>
      )}

      {!loading && loadError && (
        <div className="admin-workspace admin-workspace-single">
          <main className="admin-main">
            <header className="admin-section-head">
              <p className="admin-eyebrow">Content studio / Connection</p>
              <h1 className="admin-title">Content could not load.</h1>
              <p className="admin-description">
                The studio did not receive the saved row from Supabase. Nothing
                has been changed.
              </p>
            </header>

            <div className="admin-feedback" tabIndex={-1}>
              <div className="admin-error-banner" role="alert">
                <AlertCircle size={17} aria-hidden="true" />
                <div>
                  <strong>Supabase error</strong>
                  <p>{loadError}</p>
                  <p className="admin-hint">
                    Confirm the project URL, the anon key, the{" "}
                    <code>site_content</code> table and the public read policy.
                    Instructions are in README → Admin content studio.
                  </p>
                </div>
              </div>
            </div>

            <div className="admin-image-actions">
              <button
                type="button"
                className="admin-btn"
                onClick={() => setReloadKey((key) => key + 1)}
              >
                <RefreshCw size={15} aria-hidden="true" />
                Try again
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-quiet"
                onClick={() => void requestSignOut()}
              >
                Sign out
              </button>
            </div>
          </main>
        </div>
      )}

      {!loading && !loadError && draft && (
        <ContentEditor
          draft={draft}
          onChange={handleDraftChange}
          feedback={
            <Feedback
              validationIssues={validationIssues}
              saveError={saveError}
              notice={saveNotice}
            />
          }
        />
      )}
    </div>
  );
}

function Feedback({
  validationIssues,
  saveError,
  notice,
}: {
  validationIssues: string[];
  saveError: string | null;
  notice: string | null;
}) {
  if (!validationIssues.length && !saveError && !notice) return null;

  return (
    <div className="admin-feedback" tabIndex={-1}>
      {validationIssues.length > 0 && (
        <div className="admin-error-banner" role="alert">
          <AlertCircle size={17} aria-hidden="true" />
          <div>
            <strong>Complete these fields before saving.</strong>
            <ul className="admin-issue-list">
              {validationIssues.map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {saveError && (
        <div className="admin-error-banner" role="alert">
          <AlertCircle size={17} aria-hidden="true" />
          <div>
            <strong>Save failed</strong>
            <p>{saveError}</p>
          </div>
        </div>
      )}

      {notice && (
        <div className="admin-success-banner" role="status">
          <CheckCircle2 size={17} aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
}
