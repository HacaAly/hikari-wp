import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useSiteContent } from "../content/SiteContentProvider";
import { scrollToHash } from "../lib/scroll";
import { Logo } from "./Logo";

export function Navbar() {
  const content = useSiteContent();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      menuRef.current
        ?.querySelector<HTMLElement>("a[href], button:not([disabled])")
        ?.focus({ preventScroll: true });
    }, 90);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const go = (hash: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToHash(hash), 30);
  };

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[90] border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
          solid
            ? "border-line-dark bg-ink/90 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-4 md:h-[5.25rem]">
          <Logo onNavigate={() => setOpen(false)} />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {content.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  go(item.href);
                }}
                aria-current={active === item.href ? "true" : undefined}
                className="nav-link meta text-[0.6875rem] text-paper/90 transition-colors duration-200 hover:text-bone"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                go("#contact");
              }}
              className="btn btn-primary hidden !min-h-11 !px-5 sm:inline-flex"
            >
              Join Us
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>

            <button
              ref={toggleRef}
              type="button"
              className="relative -mr-2 flex h-12 w-12 items-center justify-center text-paper lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className="relative block h-4 w-6" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-[1.5px] w-6 bg-current transition-[transform,top] duration-300 ${
                    open ? "top-[7px] rotate-45" : "top-0 rotate-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-6 bg-current transition-[transform,top] duration-300 ${
                    open ? "top-[7px] -rotate-45" : "top-[14px] rotate-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className="menu-panel lg:hidden"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {content.nav.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                go(item.href);
              }}
              className="menu-item group flex items-center justify-between border-b border-line-dark py-4"
              style={{ transitionDelay: open ? `${140 + index * 55}ms` : "0ms" }}
            >
              <span className="display text-[2.6rem] leading-none text-paper transition-colors duration-200 group-hover:text-aka">
                {item.label}
              </span>
              <ArrowUpRight
                size={22}
                className="text-smoke transition-[transform,color] duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-aka"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        <div className="menu-item flex flex-col gap-6 pt-10" style={{ transitionDelay: open ? "470ms" : "0ms" }}>
          <a
            href={content.contact.emailHref}
            onClick={() => setOpen(false)}
            className="meta text-smoke transition-colors hover:text-bone"
          >
            {content.contact.email}
          </a>
          <a
            href={content.contact.instagramHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="meta text-smoke transition-colors hover:text-bone"
          >
            Instagram {content.contact.instagramHandle}
          </a>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              go("#contact");
            }}
            className="btn btn-primary self-start"
          >
            Join the dojo
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <p className="jp text-4xl text-aka" aria-hidden="true">
            光道
          </p>
        </div>
      </div>
    </>
  );
}
