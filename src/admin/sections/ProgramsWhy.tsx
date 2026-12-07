import type { EditableSiteContent } from "../../data/site";
import type { SectionEditorProps } from "../types";
import {
  HeadlineFields,
  ImageField,
  ListEditor,
  StringListField,
  StudioCard,
  TextArea,
  TextInput,
} from "../ui";

type ProgramItem = EditableSiteContent["programs"]["items"][number];
type ReasonItem = EditableSiteContent["reasons"][number];

export function ProgramsEditor({
  value,
  onChange,
}: SectionEditorProps<"programs">) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <>
      <StudioCard
        title="Programs section"
        description="The programs are the practical heart of the site. Keep eligibility and scheduling language honest."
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
          label="Small print"
          value={value.note}
          onChange={(note) => update("note", note)}
          rows={2}
          hint="Displayed in a quieter style beneath the introduction."
        />
      </StudioCard>

      <StudioCard
        title="Program list"
        description="Each row has a preview image, a short description and a list of what students learn. The first row opens by default on the public site."
      >
        <ListEditor<ProgramItem>
          label="Programs"
          items={value.items}
          onChange={(items) => update("items", items)}
          createItem={() => ({
            id: `program-${Date.now().toString(36)}`,
            name: "",
            meta: "",
            description: "",
            details: [""],
            image: "",
            alt: "",
          })}
          itemTitle={(item) => item.name || "New program"}
          itemMeta={(item) => item.meta}
          addLabel="Add a program"
          minItems={1}
          getKey={(item) => item.id}
          renderItem={(item, patch, index) => (
            <>
              <div className="admin-grid-2">
                <TextInput
                  label="Program name"
                  value={item.name}
                  onChange={(name) => patch({ name })}
                />
                <TextInput
                  label="Audience / level"
                  value={item.meta}
                  onChange={(meta) => patch({ meta })}
                  hint="For example: Children · Beginner friendly"
                />
              </div>

              <TextArea
                label="Description"
                value={item.description}
                onChange={(description) => patch({ description })}
                rows={3}
              />

              <StringListField
                label="What students learn"
                items={item.details}
                onChange={(details) => patch({ details })}
                addLabel="Add a detail"
                minItems={1}
              />

              <ImageField
                label="Program photograph"
                value={item.image}
                onChange={(image) => patch({ image })}
                folder="programs"
              />
              <TextArea
                label="Image description (alt text)"
                value={item.alt}
                onChange={(alt) => patch({ alt })}
                rows={2}
                hint={`Describe the photograph for screen readers. Program ${index + 1}.`}
              />
            </>
          )}
        />
      </StudioCard>
    </>
  );
}

export function WhyEditor({
  value,
  reasons,
  onChange,
  onReasonsChange,
}: {
  value: EditableSiteContent["why"];
  reasons: EditableSiteContent["reasons"];
  onChange: (value: EditableSiteContent["why"]) => void;
  onReasonsChange: (reasons: EditableSiteContent["reasons"]) => void;
}) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <>
      <StudioCard
        title="Why HIKADO"
        description="The argument for the dojo, followed by the six reasons students and parents say matter."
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
        <TextInput
          label="Button label"
          value={value.ctaLabel}
          onChange={(ctaLabel) => update("ctaLabel", ctaLabel)}
          hint="The button always links to the contact section."
        />
      </StudioCard>

      <StudioCard
        title="Scrolling words"
        description="Large outlined words move across the section. The third word is set in HIKADO red."
      >
        <StringListField
          label="Marquee words"
          items={value.words}
          onChange={(words) => update("words", words)}
          minItems={1}
          maxItems={8}
          addLabel="Add a word"
          placeholder="Discipline"
        />
      </StudioCard>

      <StudioCard
        title="Reasons"
        description="Keep each reason specific. If it could be said by any dojo, it needs a sharper detail."
      >
        <ListEditor<ReasonItem>
          label="Reasons"
          items={reasons}
          onChange={onReasonsChange}
          createItem={() => ({ name: "", description: "" })}
          itemTitle={(item) => item.name || "New reason"}
          addLabel="Add a reason"
          minItems={1}
          getKey={(item, index) => `${item.name}-${index}`}
          renderItem={(item, patch) => (
            <>
              <TextInput
                label="Reason"
                value={item.name}
                onChange={(name) => patch({ name })}
              />
              <TextArea
                label="Explanation"
                value={item.description}
                onChange={(description) => patch({ description })}
                rows={3}
              />
            </>
          )}
        />
      </StudioCard>
    </>
  );
}
