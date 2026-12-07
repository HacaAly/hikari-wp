import type { EditableSiteContent } from "../../data/site";
import type { SectionEditorProps } from "../types";
import {
  HeadlineFields,
  ImageField,
  LinkFields,
  ListEditor,
  StringListField,
  StudioCard,
  TextArea,
  TextInput,
} from "../ui";

type RecordRow = EditableSiteContent["about"]["record"][number];
type ValueItem = EditableSiteContent["values"][number];
type Principle = EditableSiteContent["philosophy"]["principles"][number];

export function HeroEditor({ value, onChange }: SectionEditorProps<"hero">) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <>
      <StudioCard
        title="Opening statement"
        description="This is the first thing a visitor reads. Keep it short, direct and grounded in real dojo language."
      >
        <StringListField
          label="Headline lines"
          description="Each line is stacked in the large display face. One to three lines work best."
          items={value.headline}
          onChange={(headline) => update("headline", headline)}
          minItems={1}
          maxItems={3}
          addLabel="Add a headline line"
          placeholder="Discipline"
        />
        <TextArea
          label="Supporting sentence"
          value={value.subheadline}
          onChange={(subheadline) => update("subheadline", subheadline)}
          rows={3}
          hint="Displayed below the headline in the hero."
        />

        <LinkFields
          label="Primary action"
          value={value.primaryCta}
          onChange={(primaryCta) => update("primaryCta", primaryCta)}
        />
        <LinkFields
          label="Secondary action"
          value={value.secondaryCta}
          onChange={(secondaryCta) => update("secondaryCta", secondaryCta)}
        />
      </StudioCard>

      <StudioCard
        title="Hero photograph"
        description="A wide, atmospheric training photograph works best here. It is overlaid with a dark gradient so the text stays readable."
      >
        <ImageField
          label="Background image"
          value={value.image}
          onChange={(image) => update("image", image)}
          folder="hero"
          hint="Use a landscape photo, ideally 2000px wide or more."
        />
        <TextArea
          label="Image description (alt text)"
          value={value.imageAlt}
          onChange={(imageAlt) => update("imageAlt", imageAlt)}
          rows={2}
          hint="Describe what is visible for screen reader users. Do not write marketing copy here."
        />
      </StudioCard>
    </>
  );
}

export function AboutEditor({ value, onChange }: SectionEditorProps<"about">) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <>
      <StudioCard
        title="The dojo"
        description="A short introduction to HIKADO. These words should be true of the dojo today, not aspirational copy."
      >
        <HeadlineFields
          value={value.headline}
          onChange={(headline) => update("headline", headline)}
        />
        <TextArea
          label="Lead paragraph"
          value={value.intro}
          onChange={(intro) => update("intro", intro)}
          rows={3}
        />
        <StringListField
          label="Body paragraphs"
          description="Displayed in two columns on larger screens."
          items={value.body}
          onChange={(body) => update("body", body)}
          rows={4}
          minItems={1}
          addLabel="Add paragraph"
          placeholder="Write one clear paragraph…"
        />
      </StudioCard>

      <StudioCard title="Vision and mission">
        <TextArea
          label="Vision"
          value={value.vision}
          onChange={(vision) => update("vision", vision)}
          rows={3}
        />
        <TextArea
          label="Mission"
          value={value.mission}
          onChange={(mission) => update("mission", mission)}
          rows={3}
        />
      </StudioCard>

      <StudioCard
        title="Dojo record"
        description="Use verified facts only. Until they are confirmed, keep the existing placeholder language."
      >
        <ListEditor<RecordRow>
          label="Record rows"
          items={value.record}
          onChange={(record) => update("record", record)}
          createItem={() => ({ label: "New record", value: "" })}
          itemTitle={(item) => item.label || "Record"}
          itemMeta={(item) => item.value}
          addLabel="Add a record row"
          getKey={(item, index) => `${item.label}-${index}`}
          renderItem={(item, patch) => (
            <div className="admin-grid-2">
              <TextInput
                label="Label"
                value={item.label}
                onChange={(label) => patch({ label })}
              />
              <TextInput
                label="Value"
                value={item.value}
                onChange={(nextValue) => patch({ value: nextValue })}
              />
            </div>
          )}
        />
      </StudioCard>

      <StudioCard title="About photographs">
        <ImageField
          label="Main photograph"
          value={value.image}
          onChange={(image) => update("image", image)}
          folder="about"
        />
        <TextArea
          label="Main photograph description (alt text)"
          value={value.imageAlt}
          onChange={(imageAlt) => update("imageAlt", imageAlt)}
          rows={2}
        />

        <ImageField
          label="Secondary photograph"
          value={value.imageSecondary}
          onChange={(imageSecondary) => update("imageSecondary", imageSecondary)}
          folder="about"
        />
        <TextArea
          label="Secondary photograph description (alt text)"
          value={value.imageSecondaryAlt}
          onChange={(imageSecondaryAlt) => update("imageSecondaryAlt", imageSecondaryAlt)}
          rows={2}
        />
      </StudioCard>
    </>
  );
}

export function ValuesEditor({ value, onChange }: SectionEditorProps<"values">) {
  return (
    <StudioCard
      title="Dojo values"
      description="Each value appears as a numbered principle: one kanji, a short name and one clear sentence."
    >
      <ListEditor<ValueItem>
        label="Values"
        items={value}
        onChange={onChange}
        createItem={() => ({ kanji: "", name: "", description: "" })}
        itemTitle={(item) => item.name || "New value"}
        itemMeta={(item) => item.kanji}
        addLabel="Add a value"
        minItems={1}
        getKey={(item, index) => `${item.name}-${index}`}
        renderItem={(item, patch) => (
          <>
            <div className="admin-grid-2">
              <TextInput
                label="Kanji"
                value={item.kanji}
                onChange={(kanji) => patch({ kanji })}
                hint="A single Japanese character used as a visual marker."
              />
              <TextInput
                label="Value name"
                value={item.name}
                onChange={(name) => patch({ name })}
              />
            </div>
            <TextArea
              label="Description"
              value={item.description}
              onChange={(description) => patch({ description })}
              rows={2}
            />
          </>
        )}
      />
    </StudioCard>
  );
}

export function PhilosophyEditor({
  value,
  onChange,
}: SectionEditorProps<"philosophy">) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <>
      <StudioCard
        title="Philosophy"
        description="The dojo's point of view, written in plain language. Avoid borrowed slogans."
      >
        <HeadlineFields
          value={value.headline}
          onChange={(headline) => update("headline", headline)}
          leadLabel="Lead line"
          accentLabel="Red accent words"
        />
        <TextArea
          label="Body"
          value={value.body}
          onChange={(body) => update("body", body)}
          rows={4}
        />
      </StudioCard>

      <StudioCard
        title="Principles"
        description="Each principle is a short lesson. The kanji is decorative and should match the idea."
      >
        <ListEditor<Principle>
          label="Principles"
          items={value.principles}
          onChange={(principles) => update("principles", principles)}
          createItem={() => ({ kanji: "", title: "", text: "" })}
          itemTitle={(item) => item.title || "New principle"}
          itemMeta={(item) => item.kanji}
          addLabel="Add a principle"
          minItems={1}
          getKey={(item, index) => `${item.title}-${index}`}
          renderItem={(item, patch) => (
            <>
              <div className="admin-grid-2">
                <TextInput
                  label="Kanji"
                  value={item.kanji}
                  onChange={(kanji) => patch({ kanji })}
                />
                <TextInput
                  label="Title"
                  value={item.title}
                  onChange={(title) => patch({ title })}
                />
              </div>
              <TextArea
                label="Explanation"
                value={item.text}
                onChange={(text) => patch({ text })}
                rows={3}
              />
            </>
          )}
        />
      </StudioCard>

      <StudioCard
        title="Philosophy photograph"
        description="A quiet, wide training image sits beneath the enso drawing."
      >
        <ImageField
          label="Image"
          value={value.image}
          onChange={(image) => update("image", image)}
          folder="philosophy"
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
