import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "../data/site";

type LightboxProps = {
  items: readonly GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];

  const goPrev = useCallback(() => {
    onNavigate((index - 1 + items.length) % items.length);
  }, [index, items.length, onNavigate]);

  const goNext = useCallback(() => {
    onNavigate((index + 1) % items.length);
  }, [index, items.length, onNavigate]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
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
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goNext, goPrev, onClose]);

  if (!item) return null;

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery image: ${item.caption}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line-dark pb-3">
        <p className="meta text-[0.6875rem] text-smoke">HIKADO / Gallery</p>
        <p className="meta text-[0.6875rem] tabular-nums text-paper">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center text-paper transition-colors duration-200 hover:text-aka"
        >
          <span className="sr-only">Close gallery</span>
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 items-center justify-center py-4">
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-0 z-10 flex h-12 w-12 items-center justify-center text-paper/70 transition-colors duration-200 hover:text-paper md:left-4"
        >
          <span className="sr-only">Previous image</span>
          <ChevronLeft size={28} aria-hidden="true" />
        </button>

        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          className="lightbox-img"
          decoding="async"
        />

        <button
          type="button"
          onClick={goNext}
          className="absolute right-0 z-10 flex h-12 w-12 items-center justify-center text-paper/70 transition-colors duration-200 hover:text-paper md:right-4"
        >
          <span className="sr-only">Next image</span>
          <ChevronRight size={28} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3 border-t border-line-dark pt-3">
        <div>
          <p className="meta text-[0.6875rem] text-aka">{item.tag}</p>
          <p className="mt-1 max-w-[42rem] text-[0.95rem] text-paper">{item.caption}</p>
        </div>
        <p className="meta text-[0.6875rem] text-smoke">
          Use ← → to move · Esc to close
        </p>
      </div>
    </div>
  );
}
