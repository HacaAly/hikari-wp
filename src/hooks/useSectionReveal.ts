import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

/**
 * Shared scroll choreography for editorial sections.
 * Every element is visible by default; motion is additive and is skipped
 * entirely for visitors who prefer reduced motion.
 */
export function useSectionReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = ref.current;
        if (!root) return;

        const reveal = (el: HTMLElement) => {
          const rect = el.getBoundingClientRect();
          const alreadyVisible = rect.top < window.innerHeight * 0.94;

          gsap.from(el, {
            y: 26,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            ...(alreadyVisible
              ? { delay: 0.08 }
              : {
                  scrollTrigger: {
                    trigger: el,
                    start: "top 92%",
                    once: true,
                  },
                }),
          });
        };

        gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach(reveal);

        gsap.utils.toArray<HTMLElement>("[data-reveal-group]", root).forEach((group) => {
          const children = Array.from(group.children) as HTMLElement[];
          if (!children.length) return;

          gsap.from(children, {
            y: 24,
            autoAlpha: 0,
            duration: 0.8,
            stagger: children.length > 8 ? 0.04 : 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: group,
              start: "top 90%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-img]", root).forEach((el) => {
          gsap.from(el, {
            scale: 1.06,
            autoAlpha: 0,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return ref;
}
