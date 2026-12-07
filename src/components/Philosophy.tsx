import { useRef } from "react";
import { useSiteContent } from "../content/SiteContentProvider";
import { gsap, useGSAP } from "../lib/gsap";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { SectionMast } from "./SectionMast";

const ENSO_PATH =
  "M160 42 C232 42 290 100 296 166 C302 232 252 288 184 294 C116 300 56 254 43 192 C30 130 65 70 120 50";

export function Philosophy() {
  const content = useSiteContent();
  const sectionRef = useSectionReveal<HTMLElement>();
  const ensoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".enso-path",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ensoRef.current,
              start: "top 80%",
              end: "center 55%",
              scrub: 0.8,
            },
          },
        );

        gsap.from(".enso-mark", {
          autoAlpha: 0,
          scale: 0.85,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ensoRef.current,
            start: "top 65%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: ensoRef },
  );

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink py-20 text-paper md:py-28 lg:py-36"
    >
      <div className="shell">
        <SectionMast tone="dark" label="Philosophy / The Way" right="道" />

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="display t-section max-w-[13ch]" data-reveal>
              {content.philosophy.headline.lead}{" "}
              <span className="text-aka">{content.philosophy.headline.accent}</span>
            </h2>

            <p className="t-body mt-8 max-w-[40rem]" data-reveal>
              {content.philosophy.body}
            </p>

            <div className="mt-12 border-t border-line-dark" data-reveal-group>
              {content.philosophy.principles.map((principle) => (
                <div
                  key={principle.title}
                  className="grid gap-3 border-b border-line-dark py-6 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-6"
                >
                  <span className="jp text-[1.6rem] leading-none text-aka" aria-hidden="true">
                    {principle.kanji}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.55rem] uppercase leading-none tracking-[0.02em] text-paper">
                      {principle.title}
                    </h3>
                    <p className="mt-3 max-w-[38rem] text-[0.9rem] leading-[1.75] text-smoke">
                      {principle.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center gap-5 sm:gap-6 lg:col-span-5 lg:min-h-[22rem] lg:gap-0">
            <div ref={ensoRef} className="relative w-full max-w-[17rem] sm:max-w-[20rem] lg:max-w-[24rem]">
              <svg viewBox="0 0 320 320" className="h-auto w-full" aria-hidden="true">
                <path
                  d={ENSO_PATH}
                  fill="none"
                  stroke="rgba(198, 40, 40, 0.16)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  className="enso-path"
                  d={ENSO_PATH}
                  pathLength="1"
                  fill="none"
                  stroke="#C62828"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="enso-mark pointer-events-none absolute inset-0 flex items-center justify-center pb-2 font-jp text-[5rem] leading-none text-paper sm:text-[6.5rem]">
                道
              </span>
            </div>

            <p className="jp absolute right-2 top-1/2 hidden -translate-y-1/2 text-[0.8rem] tracking-[0.35em] text-paper/65 sm:block" aria-hidden="true">
              空手道
            </p>
            <p className="max-w-[18rem] text-center text-[0.75rem] leading-[1.7] text-smoke lg:absolute lg:bottom-0 lg:left-0 lg:max-w-[14rem] lg:text-left">
              Ensō — the circle drawn in one breath. A reminder that practice
              is never finished.
            </p>
          </div>
        </div>

        <figure className="img-frame relative mt-16 aspect-[16/8] max-h-[30rem] w-full md:mt-24" data-reveal-img>
          <img
            src={content.philosophy.image}
            alt={content.philosophy.imageAlt}
            loading="lazy"
            decoding="async"
            className="photo"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
            aria-hidden="true"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 md:p-6">
            <span className="display text-[1.6rem] leading-none text-bone md:text-[2.2rem]">
              Stillness before the work
            </span>
            <span className="meta text-[0.6875rem] text-paper/70">
              HIKADO / Philosophy
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
