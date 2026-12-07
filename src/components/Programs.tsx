import { useEffect, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useSiteContent } from "../content/SiteContentProvider";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { scrollToHash } from "../lib/scroll";
import { SectionMast } from "./SectionMast";

export function Programs() {
  const content = useSiteContent();
  const sectionRef = useSectionReveal<HTMLElement>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [openId, setOpenId] = useState<string | null>(
    content.programs.items[0]?.id ?? null,
  );

  const activeProgram = content.programs.items[activeIndex];

  // The preview images are stacked and only the active one is visible, so
  // lazy loading can defer the others until the row changes. Warm the cache on
  // desktop after the hero has settled so a row change never flashes empty.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const timer = window.setTimeout(() => {
      content.programs.items.forEach((program) => {
        const image = new window.Image();
        image.src = program.image;
      });
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [content.programs.items]);

  return (
    <section id="programs" ref={sectionRef} className="bg-paper py-20 text-ink md:py-28 lg:py-36">
      <div className="shell">
        <SectionMast label="Training / Programs" right="稽古" />

        <div className="mt-10 grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <h2 className="display t-section lg:col-span-7" data-reveal>
            {content.programs.headline.lead}
            <br />
            <span className="text-aka">{content.programs.headline.accent}</span>
          </h2>
          <div className="lg:col-span-5" data-reveal>
            <p className="max-w-[34rem] text-[0.98rem] leading-[1.8] text-[#4c4944]">
              {content.programs.intro}
            </p>
            <p className="mt-4 text-[0.75rem] leading-[1.7] text-ash">{content.programs.note}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="hidden lg:col-span-5 lg:block">
            {activeProgram && (
              <div className="sticky top-28">
                <div className="program-preview img-frame" aria-hidden="true">
                  {content.programs.items.map((program, index) => (
                    <img
                      key={program.id}
                      src={program.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      data-active={activeIndex === index}
                    />
                  ))}

                  <span className="absolute left-0 top-0 bg-ink/85 px-3 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-paper">
                    HIKADO / Program
                  </span>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-16">
                    <div>
                      <p className="meta text-[0.6875rem] text-paper/65">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(content.programs.items.length).padStart(2, "0")}
                      </p>
                      <p className="mt-1 font-display text-[1.9rem] uppercase leading-none text-bone">
                        {activeProgram.name}
                      </p>
                    </div>
                    <span className="jp shrink-0 pb-1 text-[1.4rem] text-aka" aria-hidden="true">
                      道
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-4">
                  <span className="meta text-[0.6875rem] text-ash">{activeProgram.meta}</span>
                  <span className="meta text-[0.6875rem] text-ash">All levels</span>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            {content.programs.items.map((program, index) => {
              const open = openId === program.id;

              return (
                <article
                  key={program.id}
                  className="program-row"
                  data-active={activeIndex === index}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <button
                    type="button"
                    className="program-summary group"
                    aria-expanded={open}
                    aria-controls={`program-panel-${program.id}`}
                    onClick={() => {
                      setActiveIndex(index);
                      setOpenId(open ? null : program.id);
                    }}
                    onFocus={() => setActiveIndex(index)}
                  >
                    <span className="meta self-start pt-2 text-[0.6875rem] text-ash">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0">
                      <span className="program-title block">{program.name}</span>
                      <span className="meta mt-2 block text-[0.6875rem] text-ash">
                        {program.meta}
                      </span>
                    </span>

                    <span className="meta hidden text-[0.6875rem] text-ash sm:block">
                      {open ? "Close" : "Learn more"}
                    </span>

                    <span
                      className="flex h-9 w-9 items-center justify-center justify-self-end border border-line-light text-ink transition-colors duration-300 group-hover:border-aka"
                      aria-hidden="true"
                    >
                      {open ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <div
                    id={`program-panel-${program.id}`}
                    className="program-body"
                    data-open={open}
                    inert={!open}
                  >
                    <div className="program-body-inner">
                      <div className="pb-7 sm:pl-[3.4rem]">
                        <p className="max-w-[36rem] text-[0.9rem] leading-[1.8] text-[#4c4944]">
                          {program.description}
                        </p>

                        <ul className="mt-4 flex flex-col gap-2">
                          {program.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2.5 text-[0.8rem] leading-[1.6] text-[#3f3c38]"
                            >
                              <span className="mt-[0.55rem] block h-1 w-1 shrink-0 bg-aka" aria-hidden="true" />
                              {detail}
                            </li>
                          ))}
                        </ul>

                        <a
                          href="#contact"
                          onClick={(event) => {
                            event.preventDefault();
                            scrollToHash("#contact");
                          }}
                          className="link-line mt-5 inline-flex items-center gap-2 text-aka"
                        >
                          Enquire about this program
                          <ArrowRight size={13} aria-hidden="true" />
                        </a>

                        <div className="img-frame mt-6 aspect-[3/2] lg:hidden">
                          <img
                            src={program.image}
                            alt={program.alt}
                            loading="lazy"
                            decoding="async"
                            className="photo"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
