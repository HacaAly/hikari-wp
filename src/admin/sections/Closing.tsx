import type { SectionEditorProps } from "../types";
import {
  HeadlineFields,
  ImageField,
  LinkFields,
  StringListField,
  StudioCard,
  TextArea,
  TextInput,
} from "../ui";

export function CtaEditor({ value, onChange }: SectionEditorProps<"cta">) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <>
      <StudioCard
        title="Closing call to action"
        description="The final invitation to train. It sits on a dark photographic band just before the contact section."
      >
        <HeadlineFields
          value={value.headline}
          onChange={(headline) => update("headline", headline)}
        />
        <TextArea
          label="Body"
          value={value.body}
          onChange={(body) => update("body", body)}
          rows={3}
        />
        <LinkFields
          label="Primary action"
          value={value.primary}
          onChange={(primary) => update("primary", primary)}
        />
        <LinkFields
          label="Secondary action"
          value={value.secondary}
          onChange={(secondary) => update("secondary", secondary)}
        />
      </StudioCard>

      <StudioCard
        title="Background photograph"
        description="Decorative only. The image is shown at low opacity behind the copy and is hidden from assistive technology."
      >
        <ImageField
          label="Background image"
          value={value.image}
          onChange={(image) => update("image", image)}
          folder="cta"
          hint="A wide, high-contrast training or competition photograph works best."
        />
      </StudioCard>
    </>
  );
}

export function ContactEditor({ value, onChange }: SectionEditorProps<"contact">) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <>
      <StudioCard
        title="Contact"
        description="Only publish contact details the dojo actually monitors. Placeholders should remain until the real information is confirmed."
      >
        <HeadlineFields
          value={value.headline}
          onChange={(headline) => update("headline", headline)}
        />
        <TextArea
          label="Introduction"
          value={value.intro}
          onChange={(intro) => update("intro", intro)}
          rows={3}
        />
        <TextArea
          label="Placeholder / guidance note"
          value={value.note}
          onChange={(note) => update("note", note)}
          rows={2}
          hint="Displayed in small type under the introduction. Remove or rewrite it once all details are real."
        />
      </StudioCard>

      <StudioCard
        title="Address and map"
        description="The address is shown as separate lines. The map button opens a URL in a new tab."
      >
        <StringListField
          label="Address lines"
          items={value.addressLines}
          onChange={(addressLines) => update("addressLines", addressLines)}
          rows={2}
          minItems={1}
          addLabel="Add an address line"
          placeholder="Street, city, province, postal code"
        />
        <div className="admin-grid-2">
          <TextInput
            label="Map button label"
            value={value.mapLabel}
            onChange={(mapLabel) => update("mapLabel", mapLabel)}
          />
          <TextInput
            label="Map URL"
            value={value.mapUrl}
            onChange={(mapUrl) => update("mapUrl", mapUrl)}
            mono
            hint="A Google Maps search or share link."
          />
        </div>
      </StudioCard>

      <StudioCard title="Direct contact">
        <div className="admin-grid-2">
          <TextInput
            label="WhatsApp display number"
            value={value.whatsappDisplay}
            onChange={(whatsappDisplay) => update("whatsappDisplay", whatsappDisplay)}
            hint="How the number is written on the page."
          />
          <TextInput
            label="WhatsApp link"
            value={value.whatsappHref}
            onChange={(whatsappHref) => update("whatsappHref", whatsappHref)}
            mono
            hint="Use the full https://wa.me/<number> URL."
          />
        </div>
        <div className="admin-grid-2">
          <TextInput
            label="Email address"
            value={value.email}
            onChange={(email) => update("email", email)}
            type="email"
          />
          <TextInput
            label="Email link"
            value={value.emailHref}
            onChange={(emailHref) => update("emailHref", emailHref)}
            mono
            hint="Usually mailto: followed by the address."
          />
        </div>
        <div className="admin-grid-2">
          <TextInput
            label="Instagram handle"
            value={value.instagramHandle}
            onChange={(instagramHandle) => update("instagramHandle", instagramHandle)}
          />
          <TextInput
            label="Instagram URL"
            value={value.instagramHref}
            onChange={(instagramHref) => update("instagramHref", instagramHref)}
            mono
          />
        </div>
      </StudioCard>

      <StudioCard title="Contact photograph">
        <ImageField
          label="Image"
          value={value.image}
          onChange={(image) => update("image", image)}
          folder="contact"
        />
        <TextArea
          label="Image description (alt text)"
          value={value.imageAlt}
          onChange={(imageAlt) => update("imageAlt", imageAlt)}
          rows={2}
        />
      </StudioCard>
    </>
  );
}

export function FooterEditor({ value, onChange }: SectionEditorProps<"footer">) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <StudioCard
      title="Footer"
      description="A short statement and the legal line. Navigation, contact details and the seal are pulled from their own sections."
    >
      <TextArea
        label="Footer statement"
        value={value.description}
        onChange={(description) => update("description", description)}
        rows={3}
      />
      <TextInput
        label="Legal line"
        value={value.legal}
        onChange={(legal) => update("legal", legal)}
        hint="Use {year} where the current year should be inserted automatically."
      />
    </StudioCard>
  );
}
