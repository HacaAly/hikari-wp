import { useSiteContent } from "../content/SiteContentProvider";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { SectionMast } from "./SectionMast";

export function Activities() {
  const content = useSiteContent();
  const sectionRef = useSectionReveal<HTMLElement>();
  const [featured, ...rest] = content.activities.items;
  const secondary = rest.slice(0, 2);
  const remainder = rest.slice(2);

  return (
    <section id="activities" ref={sectionRef} className="bg-paper py-20 text-ink md:py-28 lg:py-36">
      <div className="shell">
        <SectionMast label="Activities / The dojo in motion" right="活動" />

        <div className="mt-10 grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <h2 className="display t-section lg:col-span-7" data-reveal>
            {content.activities.headline.lead}
            <br />
            <span className="text-aka">{content.activities.headline.accent}</span>
          </h2>
          <p className="max-w-[34rem] text-[0.98rem] leading-[1.8] text-[#4c4944] lg:col-span-5" data-reveal>
            {content.activities.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {featured && (
            <article className="lg:col-span-7" data-reveal>
              <figure className="img-frame img-hover aspect-[4/3]">
                <img
                  src={featured.image}
                  alt={featured.alt}
                  loading="lazy"
                  decoding="async"
                  className="photo"
                />
              </figure>
              <div className="mt-4 flex items-center justify-between gap-4 border-b border-line-light pb-3">
                <span className="meta text-[0.6875rem] text-aka">{featured.category}</span>
                <span className="meta text-[0.6875rem] text-ash">HIKADO / Archive</span>
              </div>
              <h3 className="mt-4 font-display text-[2.2rem] uppercase leading-none tracking-[0.01em] md:text-[2.6rem]">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-[38rem] text-[0.92rem] leading-[1.8] text-[#4c4944]">
                {featured.description}
              </p>
            </article>
          )}

          <div className="flex flex-col lg:col-span-5">
            {secondary.map((activity) => (
              <article
                key={activity.id}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b border-line-light pb-6 pt-6 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
                data-reveal
              >
                <figure className="img-frame img-hover aspect-[4/3]">
                  <img
                    src={activity.image}
                    alt={activity.alt}
                    loading="lazy"
                    decoding="async"
                    className="photo"
                  />
                </figure>
                <div>
                  <p className="meta text-[0.6875rem] text-aka">{activity.category}</p>
                  <h3 className="mt-2 font-display text-[1.55rem] uppercase leading-none">
                    {activity.title}
                  </h3>
                  <p className="mt-2 text-[0.78rem] leading-[1.65] text-[#4c4944]">
                    {activity.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {remainder.map((activity) => (
            <article key={activity.id} className="group" data-reveal>
              <figure className="img-frame img-hover aspect-[16/9]">
                <img
                  src={activity.image}
                  alt={activity.alt}
                  loading="lazy"
                  decoding="async"
                  className="photo"
                />
              </figure>
              <div className="mt-4 flex items-center justify-between gap-4 border-b border-line-light pb-3">
                <span className="meta text-[0.6875rem] text-aka">{activity.category}</span>
                <span className="meta text-[0.6875rem] text-ash">HIKADO</span>
              </div>
              <h3 className="mt-4 font-display text-[1.9rem] uppercase leading-none">
                {activity.title}
              </h3>
              <p className="mt-3 max-w-[34rem] text-[0.88rem] leading-[1.75] text-[#4c4944]">
                {activity.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-6 border-t border-line-light pt-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] md:gap-10">
          <div data-reveal>
            <div className="flex items-end gap-3">
              <h3 className="display text-[2.4rem] leading-none">Achievements</h3>
              <span className="jp pb-1 text-[0.9rem] text-ash" aria-hidden="true">
                記録
              </span>
            </div>
            <p className="meta mt-3 text-[0.6875rem] text-aka">Verified results only</p>
          </div>
          <div data-reveal>
            <p className="max-w-[46rem] text-[0.88rem] leading-[1.8] text-[#4c4944]">
              {content.activities.achievementNote}
            </p>
            <p className="meta mt-4 border-t border-line-light pt-3 text-[0.6875rem] text-ash">
              Awaiting verified records
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
