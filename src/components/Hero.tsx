import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useSiteContent } from "../content/SiteContentProvider";
import { gsap, useGSAP } from "../lib/gsap";
import { scrollToHash } from "../lib/scroll";
import { Seal } from "./Seal";

export function Hero() {
  const content = useSiteContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        timeline
          .fromTo(
            ".hero-media img",
            { scale: 1.08, autoAlpha: 0.55 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 1.8,
              ease: "power2.out",
            },
            0,
          )
          .from(
            ".hero-line",
            {
              yPercent: 118,
              duration: 1.15,
              stagger: 0.1,
              ease: "power4.out",
            },
            0.15,
          )
          .from(
            ".hero-top > *",
            { autoAlpha: 0, y: 10, duration: 0.7, stagger: 0.08 },
            0.35,
          )
          .from(
            ".hero-sub",
            { autoAlpha: 0, y: 18, duration: 0.8 },
            "-=0.55",
          )
          .from(
            ".hero-cta",
            { autoAlpha: 0, y: 16, duration: 0.7, stagger: 0.1 },
            "-=0.55",
          )
          .from(
            ".hero-side",
            { autoAlpha: 0, x: 24, duration: 1 },
            "-=0.8",
          )
          .from(
            ".hero-bottom > *",
            { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.08 },
            "-=0.55",
          );

        gsap.to(".hero-media img", {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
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
      id="home"
      ref={root}
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink"
    >
      <div className="hero-media absolute inset-0 -z-0">
        <img
          src={content.hero.image}
          alt={content.hero.imageAlt}
          fetchPriority="high"
          className="h-full w-full object-cover object-[62%_42%] md:object-[64%_40%]"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      </div>

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-between pb-6 pt-24 md:pb-8 md:pt-24">
        <div className="hero-top flex items-start justify-between gap-6 border-b border-line-dark pb-4">
          <p className="meta text-[0.6875rem] text-paper/80">{content.fullName}</p>
          <p className="meta hidden text-[0.6875rem] text-paper/80 sm:block">
            Karate · Discipline · Life
          </p>
          <p className="jp text-[0.95rem] tracking-[0.18em] text-paper/75" aria-hidden="true">
            光の道
          </p>
        </div>

        <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-12 lg:py-10">
          <div className="lg:col-span-8">
            <h1 className="display t-hero text-bone">
              {content.hero.headline.filter(Boolean).map((line) => (
                <span className="hero-line-mask" key={line}>
                  <span className="hero-line">{line}</span>
                </span>
              ))}
            </h1>

            <p className="hero-sub mt-7 max-w-[36rem] text-[0.98rem] leading-relaxed text-paper/80 md:mt-8 md:text-[1.075rem] md:leading-[1.75]">
              {content.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
              <a
                href={content.hero.primaryCta.href}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToHash(content.hero.primaryCta.href);
                }}
                className="hero-cta btn btn-primary w-full justify-center sm:w-auto"
              >
                {content.hero.primaryCta.label}
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={content.hero.secondaryCta.href}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToHash(content.hero.secondaryCta.href);
                }}
                className="hero-cta btn btn-ghost w-full justify-center sm:w-auto"
              >
                {content.hero.secondaryCta.label}
                <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="hero-side hidden items-center justify-end gap-6 lg:flex lg:col-span-4">
            <div className="flex flex-col items-end gap-3">
              <p className="vertical-jp jp text-[0.95rem] text-paper/70" aria-hidden="true">
                光の道
              </p>
            </div>
            <Seal
              chars="光道"
              label="HIKADO seal — hikari no michi, the way of light"
              className="h-[6.5rem] w-[4.35rem] gap-0.5 rounded-[2px] text-[2rem]"
            />
            <p className="meta max-w-[6rem] text-[0.6875rem] leading-[1.9] text-paper">
              Hikari no michi
              <br />
              The way of light
            </p>
          </aside>
        </div>

        <div className="hero-bottom grid grid-cols-2 items-end gap-6 border-t border-line-dark pt-4 lg:grid-cols-3">
          <div>
            <p className="meta text-[0.6875rem] text-smoke">Built on</p>
            <p className="meta mt-1 text-[0.6875rem] text-paper">
              Discipline · Respect · Courage
            </p>
          </div>
          <p className="meta hidden text-[0.6875rem] text-smoke lg:block">
            HIKADO / Hikari Karate Dojo
          </p>
          <a
            href="#about"
            onClick={(event) => {
              event.preventDefault();
              scrollToHash("#about");
            }}
            className="group flex min-h-11 items-center justify-self-end gap-3"
          >
            <span className="meta text-[0.6875rem] text-paper/70 transition-colors group-hover:text-bone">
              Scroll to begin
            </span>
            <span
              className="relative block h-10 w-px overflow-hidden bg-paper/25"
              aria-hidden="true"
            >
              <span className="scroll-cue absolute inset-x-0 top-0 block h-4 bg-aka" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
