import { useRef, useState, type ReactNode } from "react";
import type { EditableSiteContent } from "../data/site";
import { ActivitiesEditor, GalleryEditor } from "./sections/ActivitiesGallery";
import { CtaEditor, ContactEditor, FooterEditor } from "./sections/Closing";
import {
  AboutEditor,
  HeroEditor,
  PhilosophyEditor,
  ValuesEditor,
} from "./sections/HeroAbout";
import { ProgramsEditor, WhyEditor } from "./sections/ProgramsWhy";
import type { SectionKey } from "./types";

const SECTIONS = [
  {
    id: "hero",
    label: "Hero",
    eyebrow: "Opening",
    description:
      "The first screen: headline, supporting sentence, two actions and the photograph behind them.",
  },
  {
    id: "about",
    label: "About",
    eyebrow: "The dojo",
    description:
      "The introduction, vision and mission, verified record rows and the two photographs beside them.",
  },
  {
    id: "values",
    label: "Values",
    eyebrow: "Principles",
    description:
      "The five ideas that shape daily practice, each with a kanji, a name and one clear sentence.",
  },
  {
    id: "philosophy",
    label: "Philosophy",
    eyebrow: "The way",
    description:
      "The dojo's point of view, its three principles and the wide photograph beneath the ensō.",
  },
  {
    id: "programs",
    label: "Programs",
    eyebrow: "Training",
    description:
      "Program names, audiences, descriptions, what students learn and their preview photographs.",
  },
  {
    id: "why",
    label: "Why HIKADO",
    eyebrow: "The argument",
    description:
      "The scrolling words, the six reasons and the invitation that introduces them.",
  },
  {
    id: "activities",
    label: "Activities",
    eyebrow: "Dojo life",
    description:
      "Training, examinations, competition, seminars, community work and the achievements note.",
  },
  {
    id: "gallery",
    label: "Gallery",
    eyebrow: "The archive",
    description:
      "The photo archive, its captions and the crop used for each frame in the masonry grid.",
  },
  {
    id: "cta",
    label: "CTA",
    eyebrow: "Invitation",
    description:
      "The closing call to action, its two buttons and the photograph behind it.",
  },
  {
    id: "contact",
    label: "Contact",
    eyebrow: "Find the dojo",
    description:
      "The address, map, WhatsApp, email, Instagram and contact photograph.",
  },
  {
    id: "footer",
    label: "Footer",
    eyebrow: "The last line",
    description: "The short footer statement and the legal line.",
  },
] satisfies Array<{
  id: SectionKey;
  label: string;
  eyebrow: string;
  description: string;
}>;

export function ContentEditor({
  draft,
  onChange,
  feedback,
}: {
  draft: EditableSiteContent;
  onChange: (next: EditableSiteContent) => void;
  feedback?: ReactNode;
}) {
  const [active, setActive] = useState<SectionKey>("hero");
  const headingRef = useRef<HTMLHeadingElement>(null);

  function update<K extends SectionKey>(key: K, value: EditableSiteContent[K]) {
    onChange({ ...draft, [key]: value });
  }

  const activeIndex = SECTIONS.findIndex((section) => section.id === active);
  const current = SECTIONS[activeIndex] ?? SECTIONS[0];

  function goToSection(id: SectionKey) {
    setActive(id);
    window.requestAnimationFrame(() => {
      headingRef.current?.focus();
    });
  }

  return (
    <div className="admin-workspace">
      <aside className="admin-sidebar">
        <p className="admin-sidebar-label">Page sections</p>
        <nav aria-label="Content sections" className="admin-nav">
          {SECTIONS.map((section, index) => (
            <button
              key={section.id}
              type="button"
              className="admin-nav-btn"
              aria-current={active === section.id ? "true" : undefined}
              onClick={() => goToSection(section.id)}
            >
              <span className="admin-nav-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {section.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="admin-main">
        {feedback}
        <header className="admin-section-head">
          <p className="admin-eyebrow">
            Section {String(activeIndex + 1).padStart(2, "0")} / {current.eyebrow}
          </p>
          <h1 className="admin-title" ref={headingRef} tabIndex={-1}>
            {current.label}
          </h1>
          <p className="admin-description">{current.description}</p>
        </header>

        {active === "hero" && (
          <HeroEditor value={draft.hero} onChange={(value) => update("hero", value)} />
        )}
        {active === "about" && (
          <AboutEditor value={draft.about} onChange={(value) => update("about", value)} />
        )}
        {active === "values" && (
          <ValuesEditor value={draft.values} onChange={(value) => update("values", value)} />
        )}
        {active === "philosophy" && (
          <PhilosophyEditor
            value={draft.philosophy}
            onChange={(value) => update("philosophy", value)}
          />
        )}
        {active === "programs" && (
          <ProgramsEditor
            value={draft.programs}
            onChange={(value) => update("programs", value)}
          />
        )}
        {active === "why" && (
          <WhyEditor
            value={draft.why}
            reasons={draft.reasons}
            onChange={(value) => update("why", value)}
            onReasonsChange={(value) => update("reasons", value)}
          />
        )}
        {active === "activities" && (
          <ActivitiesEditor
            value={draft.activities}
            onChange={(value) => update("activities", value)}
          />
        )}
        {active === "gallery" && (
          <GalleryEditor value={draft.gallery} onChange={(value) => update("gallery", value)} />
        )}
        {active === "cta" && (
          <CtaEditor value={draft.cta} onChange={(value) => update("cta", value)} />
        )}
        {active === "contact" && (
          <ContactEditor value={draft.contact} onChange={(value) => update("contact", value)} />
        )}
        {active === "footer" && (
          <FooterEditor value={draft.footer} onChange={(value) => update("footer", value)} />
        )}
      </main>
    </div>
  );
}
