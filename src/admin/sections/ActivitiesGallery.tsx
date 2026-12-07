import type { EditableSiteContent } from "../../data/site";
import type { SectionEditorProps } from "../types";
import {
  HeadlineFields,
  ImageField,
  ListEditor,
  SelectInput,
  StudioCard,
  TextArea,
  TextInput,
} from "../ui";

type ActivityItem = EditableSiteContent["activities"]["items"][number];
type GalleryItem = EditableSiteContent["gallery"]["items"][number];

const ASPECT_OPTIONS = [
  { value: "aspect-[4/5]", label: "Portrait — 4:5" },
  { value: "aspect-[3/2]", label: "Landscape — 3:2" },
  { value: "aspect-[1/1]", label: "Square — 1:1" },
  { value: "aspect-[16/9]", label: "Wide — 16:9" },
];

export function ActivitiesEditor({
  value,
  onChange,
}: SectionEditorProps<"activities">) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <>
      <StudioCard
        title="Activities and achievements"
        description="The public life of the dojo: training, examinations, competition, seminars and community work."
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
          label="Achievements note"
          value={value.achievementNote}
          onChange={(achievementNote) => update("achievementNote", achievementNote)}
          rows={4}
          hint="Never publish results, gradings or milestones until they are verified. Keep the placeholder until then."
        />
      </StudioCard>

      <StudioCard
        title="Activity list"
        description="The first item becomes the large feature. The next two sit beside it, and any remaining items form a wider grid below."
      >
        <ListEditor<ActivityItem>
          label="Activities"
          items={value.items}
          onChange={(items) => update("items", items)}
          createItem={() => ({
            id: `activity-${Date.now().toString(36)}`,
            title: "",
            category: "",
            description: "",
            image: "",
            alt: "",
          })}
          itemTitle={(item) => item.title || "New activity"}
          itemMeta={(item) => item.category}
          addLabel="Add an activity"
          minItems={1}
          getKey={(item) => item.id}
          renderItem={(item, patch, index) => (
            <>
              {index === 0 && (
                <p className="admin-hint">
                  This is the featured activity. It receives the largest image on
                  the page.
                </p>
              )}
              <div className="admin-grid-2">
                <TextInput
                  label="Title"
                  value={item.title}
                  onChange={(title) => patch({ title })}
                />
                <TextInput
                  label="Category"
                  value={item.category}
                  onChange={(category) => patch({ category })}
                  hint="For example: Competition, Grading & progression"
                />
              </div>
              <TextArea
                label="Description"
                value={item.description}
                onChange={(description) => patch({ description })}
                rows={3}
              />
              <ImageField
                label="Activity photograph"
                value={item.image}
                onChange={(image) => patch({ image })}
                folder="activities"
              />
              <TextArea
                label="Image description (alt text)"
                value={item.alt}
                onChange={(alt) => patch({ alt })}
                rows={2}
              />
            </>
          )}
        />
      </StudioCard>
    </>
  );
}

export function GalleryEditor({ value, onChange }: SectionEditorProps<"gallery">) {
  function update<K extends keyof typeof value>(key: K, next: (typeof value)[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <>
      <StudioCard
        title="Gallery section"
        description="The archive is a masonry grid. Each photograph can have its own caption, tag and crop."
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
          label="Archive note"
          value={value.note}
          onChange={(note) => update("note", note)}
          hint="A small line beneath the image count. Replace the placeholder once the archive is real."
        />
      </StudioCard>

      <StudioCard
        title="Photographs"
        description="Upload as many frames as the dojo can honestly document. Every image needs a short caption, a tag and alt text."
      >
        <ListEditor<GalleryItem>
          label="Gallery frames"
          items={value.items}
          onChange={(items) => update("items", items)}
          createItem={() => ({
            src: "",
            alt: "",
            caption: "",
            tag: "",
            aspect: "aspect-[4/5]",
          })}
          itemTitle={(item) => item.caption || item.tag || "New frame"}
          itemMeta={(item) => item.tag}
          addLabel="Add a photograph"
          minItems={1}
          getKey={(item, index) => `${item.src}-${index}`}
          renderItem={(item, patch, index) => (
            <>
              <ImageField
                label="Photograph"
                value={item.src}
                onChange={(src) => patch({ src })}
                folder="gallery"
              />
              <TextArea
                label="Image description (alt text)"
                value={item.alt}
                onChange={(alt) => patch({ alt })}
                rows={2}
                hint={`Describe the photograph for screen readers. Frame ${index + 1}.`}
              />
              <div className="admin-grid-2">
                <TextInput
                  label="Caption"
                  value={item.caption}
                  onChange={(caption) => patch({ caption })}
                />
                <TextInput
                  label="Tag"
                  value={item.tag}
                  onChange={(tag) => patch({ tag })}
                  hint="For example: Training, Championship, Etiquette"
                />
              </div>
              <SelectInput
                label="Crop"
                value={item.aspect}
                onChange={(aspect) => patch({ aspect })}
                options={ASPECT_OPTIONS}
                hint="Choose the frame shape. Photos are cropped to fill it."
              />
            </>
          )}
        />
      </StudioCard>
    </>
  );
}
