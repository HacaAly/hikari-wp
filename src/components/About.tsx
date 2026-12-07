import { useSiteContent } from "../content/SiteContentProvider";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { SectionMast } from "./SectionMast";

export function About() {
  const content = useSiteContent();
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section id="about" ref={sectionRef} className="bg-paper py-20 text-ink md:py-28 lg:py-36">
      <div className="shell">
        <SectionMast label="The Dojo / HIKADO" right="光道" />

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="display t-section" data-reveal>
              {content.about.headline.lead}
              <br />
              <span className="text-aka">{content.about.headline.accent}</span>
            </h2>

            <p className="mt-8 max-w-[32rem] text-[1.12rem] leading-[1.65] text-ink md:text-[1.3rem]" data-reveal>
              {content.about.intro}
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-8">
              {content.about.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-[0.94rem] leading-[1.8] text-[#4c4944]"
                  data-reveal
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 grid gap-8 border-t border-line-light pt-8 sm:grid-cols-2">
              <div data-reveal>
                <h3 className="meta text-[0.6875rem] text-aka">Vision</h3>
                <p className="mt-3 max-w-[26rem] text-[0.95rem] leading-[1.75] text-[#3f3c38]">
                  {content.about.vision}
                </p>
              </div>
              <div data-reveal>
                <h3 className="meta text-[0.6875rem] text-aka">Mission</h3>
                <p className="mt-3 max-w-[26rem] text-[0.95rem] leading-[1.75] text-[#3f3c38]">
                  {content.about.mission}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="img-frame aspect-[4/5]" data-reveal-img>
              <img
                src={content.about.image}
                alt={content.about.imageAlt}
                loading="lazy"
                decoding="async"
                className="photo photo-warm"
              />
            </figure>
            <figcaption className="mt-3 flex items-center justify-between gap-4">
              <span className="meta text-[0.6875rem] text-ash">The training floor</span>
              <span className="meta text-[0.6875rem] text-ash">HIKADO / Hikari Karate Dojo</span>
            </figcaption>

            <figure className="img-frame mt-6 hidden aspect-[3/2] sm:block" data-reveal-img>
              <img
                src={content.about.imageSecondary}
                alt={content.about.imageSecondaryAlt}
                loading="lazy"
                decoding="async"
                className="photo"
              />
            </figure>
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line-light pt-5">
            <h3 className="display text-[2rem] md:text-[2.5rem]" data-reveal>
              Five values, one practice.
            </h3>
            <p className="jp text-[1rem] tracking-[0.3em] text-ash" aria-hidden="true">
              律 · 礼 · 勇 · 忍 · 制
            </p>
          </div>

          <ul className="mt-7 grid gap-px overflow-hidden bg-line-light sm:grid-cols-2 lg:grid-cols-5" data-reveal-group>
            {content.values.map((value) => (
              <li key={value.name} className="flex flex-col bg-paper px-5 py-6 md:px-6 md:py-8">
                <span className="jp text-[2.6rem] leading-none text-aka" aria-hidden="true">
                  {value.kanji}
                </span>
                <h4 className="mt-5 font-display text-[1.55rem] uppercase leading-none tracking-[0.03em]">
                  {value.name}
                </h4>
                <p className="mt-3 text-[0.82rem] leading-[1.7] text-[#4c4944]">
                  {value.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 grid gap-8 border-t border-line-light pt-8 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h3 className="display t-sub text-ink" data-reveal>
              The dojo
              <br />
              record.
            </h3>
            <p className="mt-4 max-w-[26rem] text-[0.88rem] leading-[1.75] text-[#4c4944]" data-reveal>
              Founding details, address and instructor information are placeholders
              until they are confirmed by HIKADO.
            </p>
          </div>

          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7" data-reveal-group>
            {content.about.record.map((row) => (
              <div key={row.label} className="flex flex-col gap-1 border-b border-line-light py-4">
                <dt className="meta text-[0.6875rem] text-ash">{row.label}</dt>
                <dd className="text-[0.95rem] font-medium text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
