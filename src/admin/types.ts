import type { EditableSiteContent } from "../data/site";

/** Content sections that can be edited in the studio. */
export type SectionKey = keyof EditableSiteContent;

export type SectionEditorProps<K extends SectionKey> = {
  value: EditableSiteContent[K];
  onChange: (value: EditableSiteContent[K]) => void;
};
