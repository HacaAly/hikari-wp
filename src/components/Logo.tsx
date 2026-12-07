import { Seal } from "./Seal";

type LogoProps = {
  onNavigate?: () => void;
};

export function Logo({ onNavigate }: LogoProps) {
  return (
    <a
      href="#home"
      onClick={onNavigate}
      className="group flex min-h-11 items-center gap-3"
      aria-label="HIKADO — Hikari Karate Dojo, back to top"
    >
      <Seal chars="光" className="h-9 w-9 shrink-0 text-[1.1rem] transition-transform duration-500 group-hover:rotate-[-4deg]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.55rem] tracking-[0.19em] text-paper">
          HIKADO
        </span>
        <span className="meta mt-1 text-[0.6875rem] tracking-[0.24em] text-paper/80">
          Hikari Karate Dojo
        </span>
      </span>
    </a>
  );
}
