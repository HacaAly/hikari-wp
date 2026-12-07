import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useSiteContent } from "../content/SiteContentProvider";
import { gsap, useGSAP } from "../lib/gsap";
import { scrollToHash } from "../lib/scroll";
import { Seal } from "./Seal";

export function Cta() {
  const content = useSiteContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cta-seal", {
          yPercent: 30,
          autoAlpha: 0,
          rotate: -8,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 72%",
            once: true,
          },
        });

        gsap.to(".cta-media img", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="join"
      ref={root}
      className="relative isolate overflow-hidden border-y border-line-dark bg-ink text-paper"
    >
      <div className="cta-media absolute inset-0">
        <img
          src={content.cta.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-30"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/72"
          aria-hidden="true"
        />
      </div>

      <div className="shell relative z-10 py-20 md:py-28 lg:py-32">
        <div className="flex items-center justify-between gap-4 border-b border-line-dark pb-3">
          <span className="meta text-[0.6875rem] text-smoke">Begin / HIKADO</span>
          <span className="jp text-[0.8rem] tracking-[0.22em] text-paper/60" aria-hidden="true">
            入門
          </span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="display t-section max-w-[16ch]">
              {content.cta.headline.lead}{" "}
              <span className="text-aka">{content.cta.headline.accent}</span>
            </h2>
            <p className="mt-7 max-w-[34rem] text-[1rem] leading-[1.8] text-smoke">
              {content.cta.body}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={content.cta.primary.href}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToHash(content.cta.primary.href);
                }}
                className="btn btn-primary"
              >
                {content.cta.primary.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={content.cta.secondary.href}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToHash(content.cta.secondary.href);
                }}
                className="btn btn-ghost"
              >
                {content.cta.secondary.label}
              </a>
            </div>
          </div>

          <div className="flex items-end justify-start gap-6 lg:col-span-4 lg:justify-end">
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="vertical-jp jp text-[0.95rem] text-paper/70" aria-hidden="true">
                光の道
              </p>
              <p className="meta max-w-[11rem] text-[0.6875rem] leading-[1.9] text-smoke lg:text-right">
                Hikari no michi
                <br />
                The way of light
              </p>
            </div>
            <Seal
              chars="光道"
              label="HIKADO seal — hikari no michi, the way of light"
              className="cta-seal h-[7.5rem] w-[5rem] gap-1 rounded-[2px] text-[2.3rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
