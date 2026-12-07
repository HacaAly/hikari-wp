import { ArrowUpRight, Mail, MapPin, MessageCircle, Instagram } from "lucide-react";
import { useSiteContent } from "../content/SiteContentProvider";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { SectionMast } from "./SectionMast";

export function Contact() {
  const content = useSiteContent();
  const sectionRef = useSectionReveal<HTMLElement>();
  const { contact } = content;

  return (
    <section id="contact" ref={sectionRef} className="bg-paper py-20 text-ink md:py-28 lg:py-36">
      <div className="shell">
        <SectionMast label="Contact / Find the dojo" right="連絡" />

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 className="display t-section" data-reveal>
              {contact.headline.lead}
              <br />
              <span className="text-aka">{contact.headline.accent}</span>
            </h2>

            <p
              className="mt-7 max-w-[36rem] text-[1rem] leading-[1.8] text-[#4c4944]"
              data-reveal
            >
              {contact.intro}
            </p>

            <dl className="mt-10 border-t border-line-light" data-reveal-group>
              <div className="contact-row">
                <dt className="meta flex items-center gap-2 text-[0.6875rem] text-ash">
                  <MapPin size={13} aria-hidden="true" />
                  Visit
                </dt>
                <dd className="text-[0.95rem] leading-[1.7] text-ink">
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a
                    href={contact.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-line mt-3 inline-flex items-center gap-2 text-aka"
                  >
                    {contact.mapLabel}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="contact-row">
                <dt className="meta flex items-center gap-2 text-[0.6875rem] text-ash">
                  <MessageCircle size={13} aria-hidden="true" />
                  WhatsApp
                </dt>
                <dd>
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[0.95rem] text-ink underline decoration-line-light underline-offset-4 transition-colors hover:text-aka"
                  >
                    {contact.whatsappDisplay}
                  </a>
                </dd>
              </div>

              <div className="contact-row">
                <dt className="meta flex items-center gap-2 text-[0.6875rem] text-ash">
                  <Mail size={13} aria-hidden="true" />
                  Email
                </dt>
                <dd>
                  <a
                    href={contact.emailHref}
                    className="text-[0.95rem] text-ink underline decoration-line-light underline-offset-4 transition-colors hover:text-aka"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>

              <div className="contact-row">
                <dt className="meta flex items-center gap-2 text-[0.6875rem] text-ash">
                  <Instagram size={13} aria-hidden="true" />
                  Instagram
                </dt>
                <dd>
                  <a
                    href={contact.instagramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[0.95rem] text-ink underline decoration-line-light underline-offset-4 transition-colors hover:text-aka"
                  >
                    {contact.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>

            <p className="mt-5 max-w-[34rem] text-[0.75rem] leading-[1.75] text-ash">
              {contact.note}
            </p>
          </div>

          <div className="lg:col-span-5">
            <figure className="img-frame aspect-[4/5]" data-reveal-img>
              <img
                src={contact.image}
                alt={contact.imageAlt}
                loading="lazy"
                decoding="async"
                className="photo photo-warm"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="meta text-[0.6875rem] text-paper/70">First visit</p>
                <p className="mt-2 font-display text-[1.9rem] uppercase leading-none text-bone">
                  Arrive as you are.
                </p>
              </figcaption>
            </figure>

            <div className="mt-6 border border-line-light p-5 md:p-6">
              <h3 className="meta text-[0.6875rem] text-aka">Before you come</h3>
              <p className="mt-3 text-[0.88rem] leading-[1.8] text-[#4c4944]">
                Message the dojo to confirm the current schedule, the right
                program for your age and experience, and whether a trial session
                is available. The beginner path assumes no prior training.
              </p>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ink mt-5 w-full"
              >
                Message the dojo
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
