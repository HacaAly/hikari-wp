import { lazy, Suspense, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Philosophy } from "./components/Philosophy";
import { Programs } from "./components/Programs";
import { WhyHikado } from "./components/WhyHikado";
import { Activities } from "./components/Activities";
import { Gallery } from "./components/Gallery";
import { Cta } from "./components/Cta";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { SiteContentProvider } from "./content/SiteContentProvider";
import { ScrollTrigger } from "./lib/gsap";
import { scrollToHash } from "./lib/scroll";

const AdminApp = lazy(() => import("./admin/AdminApp"));

function isAdminRoute() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/admin" || path.endsWith("/admin")) return true;

  // Fallback for static hosts without an SPA rewrite for /admin.
  return new URLSearchParams(window.location.search).get("admin") === "1";
}

function PublicSite() {
  useEffect(() => {
    // Fonts, lazy images and the browser restoring a scroll position can move
    // section boundaries after ScrollTrigger first measures them. Re-measure
    // once the page has settled so revealed content never stays hidden.
    const refresh = () => ScrollTrigger.refresh();
    let cancelled = false;

    const timers = [window.setTimeout(refresh, 800), window.setTimeout(refresh, 2200)];

    // A shared deep link such as /#contact is resolved by the browser before
    // React has rendered the page, so the browser finds nothing to scroll to.
    // Re-run the jump once the sections exist, then once more after fonts and
    // reveals have settled the layout.
    const initialHash = window.location.hash;
    if (initialHash.length > 1 && initialHash !== "#main") {
      window.setTimeout(() => scrollToHash(initialHash, true), 80);
    }

    document.fonts?.ready.then(() => {
      if (cancelled) return;
      refresh();
      if (initialHash.length > 1 && initialHash !== "#main") {
        scrollToHash(initialHash, true);
      }
    });

    window.addEventListener("load", refresh);
    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <SiteContentProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Philosophy />
        <Programs />
        <WhyHikado />
        <Activities />
        <Gallery />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </SiteContentProvider>
  );
}

function AdminLoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink text-paper">
      <p className="meta text-smoke">Loading content studio…</p>
    </div>
  );
}

function App() {
  if (isAdminRoute()) {
    return (
      <Suspense fallback={<AdminLoadingScreen />}>
        <AdminApp />
      </Suspense>
    );
  }

  return <PublicSite />;
}

export default App;
