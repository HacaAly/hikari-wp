import type { EditableSiteContent } from "../data/site";

function missing(value: string | undefined | null) {
  return !value || value.trim().length === 0;
}

function requireText(
  issues: string[],
  value: string | undefined | null,
  label: string,
) {
  if (missing(value)) issues.push(label);
}

/**
 * The studio is forgiving while you type, strict when you save. These are the
 * fields the page cannot lay out or describe without. Copy is deliberately
 * not judged for style.
 */
export function validateContent(content: EditableSiteContent): string[] {
  const issues: string[] = [];

  if (!content.hero.headline.some((line) => line.trim())) {
    issues.push("Hero: add at least one headline line.");
  }
  requireText(issues, content.hero.subheadline, "Hero: supporting sentence is empty.");
  requireText(issues, content.hero.primaryCta.label, "Hero: primary button label is empty.");
  requireText(issues, content.hero.primaryCta.href, "Hero: primary button link is empty.");
  requireText(issues, content.hero.secondaryCta.label, "Hero: secondary button label is empty.");
  requireText(issues, content.hero.secondaryCta.href, "Hero: secondary button link is empty.");
  requireText(issues, content.hero.image, "Hero: background image is missing.");
  requireText(issues, content.hero.imageAlt, "Hero: image description is missing.");

  requireText(issues, content.about.headline.lead, "About: lead line is empty.");
  requireText(issues, content.about.headline.accent, "About: accent line is empty.");
  requireText(issues, content.about.intro, "About: lead paragraph is empty.");
  if (!content.about.body.some((paragraph) => paragraph.trim())) {
    issues.push("About: add at least one body paragraph.");
  }
  requireText(issues, content.about.image, "About: main photograph is missing.");
  requireText(issues, content.about.imageAlt, "About: main photograph description is missing.");
  requireText(issues, content.about.imageSecondary, "About: secondary photograph is missing.");
  requireText(
    issues,
    content.about.imageSecondaryAlt,
    "About: secondary photograph description is missing.",
  );

  if (content.values.length === 0) issues.push("Values: add at least one value.");
  content.values.forEach((item, index) => {
    requireText(issues, item.name, `Values: item ${index + 1} has no name.`);
    requireText(issues, item.description, `Values: item ${index + 1} has no description.`);
  });

  requireText(issues, content.philosophy.headline.lead, "Philosophy: lead line is empty.");
  requireText(issues, content.philosophy.headline.accent, "Philosophy: accent line is empty.");
  requireText(issues, content.philosophy.body, "Philosophy: body is empty.");
  if (content.philosophy.principles.length === 0) {
    issues.push("Philosophy: add at least one principle.");
  }
  content.philosophy.principles.forEach((item, index) => {
    requireText(issues, item.title, `Philosophy: principle ${index + 1} has no title.`);
    requireText(issues, item.text, `Philosophy: principle ${index + 1} has no explanation.`);
  });
  requireText(issues, content.philosophy.image, "Philosophy: image is missing.");
  requireText(issues, content.philosophy.imageAlt, "Philosophy: image description is missing.");

  requireText(issues, content.programs.headline.lead, "Programs: lead line is empty.");
  requireText(issues, content.programs.headline.accent, "Programs: accent line is empty.");
  requireText(issues, content.programs.intro, "Programs: introduction is empty.");
  if (content.programs.items.length === 0) {
    issues.push("Programs: add at least one program.");
  }
  content.programs.items.forEach((item, index) => {
    requireText(issues, item.name, `Programs: program ${index + 1} has no name.`);
    requireText(issues, item.meta, `Programs: program ${index + 1} has no audience or level.`);
    requireText(
      issues,
      item.description,
      `Programs: program ${index + 1} has no description.`,
    );
    requireText(issues, item.image, `Programs: program ${index + 1} has no photograph.`);
    requireText(
      issues,
      item.alt,
      `Programs: program ${index + 1} has no image description.`,
    );
  });

  requireText(issues, content.why.headline.lead, "Why HIKADO: lead line is empty.");
  requireText(issues, content.why.headline.accent, "Why HIKADO: accent line is empty.");
  requireText(issues, content.why.intro, "Why HIKADO: introduction is empty.");
  requireText(issues, content.why.ctaLabel, "Why HIKADO: button label is empty.");
  if (content.why.words.length === 0) issues.push("Why HIKADO: add at least one marquee word.");
  if (content.reasons.length === 0) issues.push("Why HIKADO: add at least one reason.");
  content.reasons.forEach((item, index) => {
    requireText(issues, item.name, `Why HIKADO: reason ${index + 1} has no name.`);
    requireText(
      issues,
      item.description,
      `Why HIKADO: reason ${index + 1} has no explanation.`,
    );
  });

  requireText(issues, content.activities.headline.lead, "Activities: lead line is empty.");
  requireText(issues, content.activities.headline.accent, "Activities: accent line is empty.");
  requireText(issues, content.activities.intro, "Activities: introduction is empty.");
  requireText(
    issues,
    content.activities.achievementNote,
    "Activities: achievements note is empty.",
  );
  if (content.activities.items.length === 0) {
    issues.push("Activities: add at least one activity.");
  }
  content.activities.items.forEach((item, index) => {
    requireText(issues, item.title, `Activities: activity ${index + 1} has no title.`);
    requireText(issues, item.category, `Activities: activity ${index + 1} has no category.`);
    requireText(
      issues,
      item.description,
      `Activities: activity ${index + 1} has no description.`,
    );
    requireText(issues, item.image, `Activities: activity ${index + 1} has no photograph.`);
    requireText(
      issues,
      item.alt,
      `Activities: activity ${index + 1} has no image description.`,
    );
  });

  requireText(issues, content.gallery.headline.lead, "Gallery: lead line is empty.");
  requireText(issues, content.gallery.headline.accent, "Gallery: accent line is empty.");
  requireText(issues, content.gallery.intro, "Gallery: introduction is empty.");
  if (content.gallery.items.length === 0) {
    issues.push("Gallery: add at least one photograph.");
  }
  content.gallery.items.forEach((item, index) => {
    requireText(issues, item.src, `Gallery: frame ${index + 1} has no photograph.`);
    requireText(issues, item.alt, `Gallery: frame ${index + 1} has no image description.`);
    requireText(issues, item.caption, `Gallery: frame ${index + 1} has no caption.`);
    requireText(issues, item.tag, `Gallery: frame ${index + 1} has no tag.`);
  });

  requireText(issues, content.cta.headline.lead, "CTA: lead line is empty.");
  requireText(issues, content.cta.headline.accent, "CTA: accent line is empty.");
  requireText(issues, content.cta.body, "CTA: body is empty.");
  requireText(issues, content.cta.primary.label, "CTA: primary button label is empty.");
  requireText(issues, content.cta.primary.href, "CTA: primary button link is empty.");
  requireText(issues, content.cta.secondary.label, "CTA: secondary button label is empty.");
  requireText(issues, content.cta.secondary.href, "CTA: secondary button link is empty.");
  requireText(issues, content.cta.image, "CTA: background photograph is missing.");

  requireText(issues, content.contact.headline.lead, "Contact: lead line is empty.");
  requireText(issues, content.contact.headline.accent, "Contact: accent line is empty.");
  requireText(issues, content.contact.intro, "Contact: introduction is empty.");
  requireText(issues, content.contact.image, "Contact: image is missing.");
  requireText(issues, content.contact.imageAlt, "Contact: image description is missing.");
  if (!content.contact.addressLines.some((line) => line.trim())) {
    issues.push("Contact: add at least one address line.");
  }
  requireText(issues, content.contact.mapLabel, "Contact: map button label is empty.");
  requireText(issues, content.contact.mapUrl, "Contact: map URL is empty.");
  requireText(issues, content.contact.whatsappDisplay, "Contact: WhatsApp number is empty.");
  requireText(issues, content.contact.whatsappHref, "Contact: WhatsApp link is empty.");
  requireText(issues, content.contact.email, "Contact: email address is empty.");
  requireText(issues, content.contact.emailHref, "Contact: email link is empty.");
  requireText(issues, content.contact.instagramHandle, "Contact: Instagram handle is empty.");
  requireText(issues, content.contact.instagramHref, "Contact: Instagram URL is empty.");

  requireText(issues, content.footer.description, "Footer: statement is empty.");
  requireText(issues, content.footer.legal, "Footer: legal line is empty.");

  return issues;
}
