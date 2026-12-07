import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useSiteContent } from "../content/SiteContentProvider";
import { gsap, useGSAP } from "../lib/gsap";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { scrollToHash } from "../lib/scroll";

export function WhyHikado() {
  const content = useSiteContent();
  const sectionRef = useSectionReveal<HTMLElement>();
  const marqueeRef = useRef<HTMLDivElement>(null);
  const { why, reasons } = content;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".marquee-track", {
          xPercent: -50,
          ease: "none",
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: marqueeRef },
  );

  return (
    <section id="why" ref={sectionRef} className="overflow-hidden bg-ink pb-20 pt-0 text-paper md:pb-28 lg:pb-32">
      <div className="marquee py-5 md:py-7" ref={marqueeRef}>
        <p className="sr-only">
          {why.words.join(", ")}.
        </p>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((set) => (
            <div className="flex shrink-0 items-center" key={set}>
              {why.words.map((word, index) => (
                <span className="flex items-center" key={`${set}-${word}`}>
                  <span
                    className="marquee-word"
                    data-solid={index === 2 ? "true" : undefined}
                  >
                    {word}
                  </span>
                  {index < why.words.length - 1 && (
                    <span className="mx-1 block h-2 w-2 shrink-0 bg-aka md:mx-2" />
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="shell pt-16 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
            <h2 className="display t-section" data-reveal>
              {why.headline.lead}
              <br />
              <span className="text-aka">{why.headline.accent}</span>
            </h2>
            <p className="t-body mt-6 max-w-[27rem]" data-reveal>
              {why.intro}
            </p>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToHash("#contact");
              }}
              className="btn btn-ghost mt-8"
              data-reveal
            >
              {why.ctaLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <ol className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8" data-reveal-group>
            {reasons.map((reason, index) => (
              <li
                key={reason.name}
                className={`border-t border-line-dark py-6 md:py-8 ${
                  index % 2 === 1 ? "sm:mt-10" : ""
                }`}
              >
                <span className="block h-px w-8 bg-aka" aria-hidden="true" />
                <h3 className="mt-5 font-display text-[1.75rem] uppercase leading-none tracking-[0.02em]">
                  {reason.name}
                </h3>
                <p className="mt-3 max-w-[24rem] text-[0.86rem] leading-[1.75] text-smoke">
                  {reason.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
