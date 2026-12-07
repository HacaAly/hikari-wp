import { ArrowUp } from "lucide-react";
import { useSiteContent } from "../content/SiteContentProvider";
import { scrollToHash } from "../lib/scroll";
import { Seal } from "./Seal";

export function Footer() {
  const content = useSiteContent();
  const legal = content.footer.legal.replace(
    /\{year\}/g,
    String(new Date().getFullYear()),
  );

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="h-1 w-full bg-aka" aria-hidden="true" />

      <div className="shell pt-14 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-start gap-4">
              <Seal
                chars={content.kanji}
                label="HIKADO seal"
                className="h-14 w-9 shrink-0 gap-0.5 rounded-[2px] text-[0.95rem]"
              />
              <div>
                <p className="display text-[2.1rem] leading-none tracking-[0.08em]">
                  {content.name}
                </p>
                <p className="meta mt-2 text-[0.6875rem] text-smoke">
                  {content.fullName}
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-[24rem] text-[0.86rem] leading-[1.8] text-smoke">
              {content.footer.description}
            </p>

            <p className="jp mt-8 text-[0.85rem] tracking-[0.3em] text-paper/65" aria-hidden="true">
              光の道
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <h2 className="meta text-[0.6875rem] text-smoke">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 lg:grid-cols-1">
              {content.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToHash(item.href);
                    }}
                    className="inline-flex min-h-8 items-center text-[0.85rem] text-paper/75 transition-colors duration-200 hover:text-bone"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="meta text-[0.6875rem] text-smoke">Contact</h2>
            <ul className="mt-4 flex flex-col gap-2 text-[0.85rem] text-paper/75">
              <li>
                <a href={content.contact.emailHref} className="transition-colors hover:text-bone">
                  {content.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={content.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-bone"
                >
                  {content.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={content.contact.instagramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-bone"
                >
                  {content.contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line-dark py-5">
          <p className="meta text-[0.6875rem] text-smoke">{legal}</p>
          <div className="flex items-center gap-6">
            <span className="meta hidden text-[0.6875rem] text-smoke sm:block">
              Built for the practice
            </span>
            <button
              type="button"
              onClick={() => scrollToHash("#home")}
              className="group flex min-h-11 items-center gap-2 text-paper transition-colors hover:text-aka"
            >
              <span className="meta text-[0.6875rem]">Back to top</span>
              <span className="flex h-8 w-8 items-center justify-center border border-line-dark transition-colors group-hover:border-aka">
                <ArrowUp size={14} aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        <p
          className="display select-none pb-6 pt-2 text-center text-[28vw] leading-[0.9] tracking-[0.02em] text-paper/[0.06]"
          aria-hidden="true"
        >
          HIKADO
        </p>
      </div>
    </footer>
  );
}
