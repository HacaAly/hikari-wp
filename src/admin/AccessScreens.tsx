import { useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowLeft, Loader2, LogIn, ShieldAlert } from "lucide-react";
import { Seal } from "../components/Seal";
import { supabase } from "../lib/supabase";
import { TextInput } from "./ui";

export function AdminBrand({ newTab = false }: { newTab?: boolean }) {
  return (
    <a
      href="/"
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noreferrer" : undefined}
      className="admin-brand"
      aria-label="HIKADO — back to the public website"
    >
      <Seal chars="光" />
      <span className="admin-brand-copy">
        <span className="admin-brand-name">HIKADO</span>
        <span className="admin-brand-sub">Content studio</span>
      </span>
    </a>
  );
}

function AccessShell({
  children,
  card,
}: {
  children: ReactNode;
  card: ReactNode;
}) {
  return (
    <div className="admin-access">
      <header className="admin-access-head">
        <AdminBrand />
        <a href="/" className="admin-link">
          <ArrowLeft size={14} aria-hidden="true" />
          Public website
        </a>
      </header>

      <main className="admin-access-main">
        <div className="admin-access-grid">
          <div className="admin-access-intro">
            <p className="admin-eyebrow">Private surface / HIKADO</p>
            {children}
          </div>
          {card}
        </div>
      </main>

      <footer className="admin-access-footer">
        <span>HIKADO / Content studio</span>
        <span>No public sign-up</span>
      </footer>
    </div>
  );
}

export function SetupScreen() {
  return (
    <AccessShell
      card={
        <section className="admin-access-card" aria-labelledby="setup-heading">
          <h2 id="setup-heading">Connection checklist</h2>
          <p className="admin-access-copy">
            Setup takes one Supabase project. The full SQL and deployment notes
            are in <strong>README.md → Admin content studio</strong>.
          </p>

          <ol className="admin-setup-steps">
            <li className="admin-setup-step">
              Create a Supabase project and open the SQL editor.
            </li>
            <li className="admin-setup-step">
              Run <code>supabase/schema.sql</code> from this repository.
            </li>
            <li className="admin-setup-step">
              Create <code>.env.local</code> with the public project credentials:
              <code className="admin-code">
                {"VITE_SUPABASE_URL=https://<project-ref>.supabase.co\nVITE_SUPABASE_ANON_KEY=<anon-public-key>"}
              </code>
            </li>
            <li className="admin-setup-step">
              Restart the dev server (or rebuild for production).
            </li>
            <li className="admin-setup-step">
              Create the editor in Supabase Authentication, then add that user
              to <code>site_admins</code>.
            </li>
            <li className="admin-setup-step">
              Reload <code>/admin</code> and sign in.
            </li>
          </ol>

          <p className="admin-access-note">
            The public site still works without Supabase and falls back to
            <code> src/data/site.ts</code>. Never put a <code>service_role</code>{" "}
            key in this app.
          </p>
        </section>
      }
    >
      <h1 className="admin-title">Connect Supabase to begin.</h1>
      <p>
        This studio lets an authorised HIKADO editor replace copy and upload
        photographs without touching the codebase. Supabase stores the content
        and images; the public page reads the latest saved version.
      </p>
      <p>
        No credentials were found in the build. That is expected for a public
        preview: the website continues to use its local defaults.
      </p>
    </AccessShell>
  );
}

export function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;

    setBusy(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setBusy(false);
    }
  };

  return (
    <AccessShell
      card={
        <section className="admin-access-card" aria-labelledby="login-heading">
          <h2 id="login-heading">Sign in</h2>
          <p className="admin-access-copy">
            Use the editor account created in Supabase. It must also be listed in
            the <code>site_admins</code> table.
          </p>

          <form className="admin-access-form" onSubmit={submit}>
            <TextInput
              label="Email"
              value={email}
              onChange={setEmail}
              type="email"
              autoComplete="email"
              placeholder="editor@hikado.example"
            />
            <TextInput
              label="Password"
              value={password}
              onChange={setPassword}
              type="password"
              autoComplete="current-password"
              placeholder="Your password"
            />

            {error && (
              <p className="admin-error-banner" role="alert">
                <AlertCircle size={16} aria-hidden="true" />
                <span>{error}</span>
              </p>
            )}

            <button
              type="submit"
              className="admin-btn admin-btn-primary"
              disabled={busy || !email.trim() || !password}
            >
              {busy ? (
                <Loader2 size={15} className="admin-spin" aria-hidden="true" />
              ) : (
                <LogIn size={15} aria-hidden="true" />
              )}
              {busy ? "Signing in…" : "Sign in to studio"}
            </button>
          </form>

          <p className="admin-access-note">
            There is no public sign-up. If you have lost access, reset the user
            in Supabase Authentication or add the account to{" "}
            <code>site_admins</code>. Instructions are in the README.
          </p>
        </section>
      }
    >
      <h1 className="admin-title">The dojo, kept current.</h1>
      <p>
        Edit the words and photographs that appear on the HIKADO website. Save
        once and the public page reads the new version.
      </p>
      <p>
        Access is limited to accounts explicitly marked as site administrators.
        Row-level security enforces the same rule in the database.
      </p>
    </AccessShell>
  );
}

export function NotAuthorizedScreen({
  email,
  error,
  onSignOut,
}: {
  email: string;
  error?: string | null;
  onSignOut: () => void;
}) {
  return (
    <AccessShell
      card={
        <section className="admin-access-card" aria-labelledby="denied-heading">
          <h2 id="denied-heading">Not authorised</h2>
          <p className="admin-access-copy">
            <strong>{email}</strong> is signed in, but this account is not listed
            in <code>site_admins</code>. Ask the project owner to add it.
          </p>

          {error && (
            <p className="admin-error-banner" role="alert">
              <ShieldAlert size={16} aria-hidden="true" />
              <span>{error}</span>
            </p>
          )}

          <div className="admin-access-form">
            <button
              type="button"
              className="admin-btn"
              onClick={onSignOut}
            >
              Sign out
            </button>
            <a href="/" className="admin-btn admin-btn-quiet">
              Back to public website
            </a>
          </div>

          <p className="admin-access-note">
            This screen is shown before any content is loaded. Database policies
            also reject writes from non-admin accounts.
          </p>
        </section>
      }
    >
      <h1 className="admin-title">This door is not open.</h1>
      <p>
        A Supabase login is not enough. The account must also be explicitly
        granted editor access by the project owner.
      </p>
    </AccessShell>
  );
}
