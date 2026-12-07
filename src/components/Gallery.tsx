import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { useSiteContent } from "../content/SiteContentProvider";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { Lightbox } from "./Lightbox";
import { SectionMast } from "./SectionMast";

export function Gallery() {
  const content = useSiteContent();
  const sectionRef = useSectionReveal<HTMLElement>();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gallery = content.gallery;

  return (
    <section id="gallery" ref={sectionRef} className="bg-ink py-20 text-paper md:py-28 lg:py-36">
      <div className="shell">
        <SectionMast tone="dark" label="Gallery / The archive" right="写真" />

        <div className="mt-10 grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <h2 className="display t-section lg:col-span-7" data-reveal>
            {gallery.headline.lead}
            <br />
            <span className="text-aka">{gallery.headline.accent}</span>
          </h2>

          <div className="lg:col-span-5" data-reveal>
            <p className="max-w-[32rem] text-[0.98rem] leading-[1.8] text-smoke">
              {gallery.intro}
            </p>
            <div className="mt-4 flex flex-col gap-2 border-t border-line-dark pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="meta text-[0.6875rem] text-smoke">
                {String(gallery.items.length).padStart(2, "0")} frames
              </span>
              <span className="meta text-[0.6875rem] text-smoke/70">
                {gallery.note}
              </span>
            </div>
          </div>
        </div>

        <div className="gallery-masonry mt-10 md:mt-14" data-reveal-group>
          {gallery.items.map((item, index) => (
            <button
              key={`${item.src}-${index}`}
              type="button"
              className="gallery-item"
              aria-label={`Open image: ${item.caption} (${item.tag})`}
              onClick={() => setLightboxIndex(index)}
            >
              <div className={`w-full ${item.aspect}`}>
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="gallery-caption">
                <span className="meta text-[0.6875rem] text-paper">{item.caption}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-paper/30 text-paper">
                  <Maximize2 size={12} aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={gallery.items}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
