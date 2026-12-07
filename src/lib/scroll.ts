import { ScrollTrigger } from "./gsap";

export function scrollToHash(hash: string, instant = false) {
  const id = hash.replace("#", "");
  const target = document.getElementById(id);
  if (!target) return;

  // Anchor jumps can skip the scroll positions where ScrollTrigger last
  // measured its sections. Re-measure before and after the scroll so every
  // reveal on the destination screen has fired.
  ScrollTrigger.refresh();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const offset = id === "home" ? 0 : 76;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top,
    behavior: reduceMotion || instant ? "auto" : "smooth",
  });

  window.setTimeout(
    () => ScrollTrigger.refresh(),
    reduceMotion || instant ? 60 : 700,
  );
}
