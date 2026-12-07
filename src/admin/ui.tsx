import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { uploadSiteImage } from "./imageUpload";

export function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function StudioCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="admin-card">
      <header className="admin-card-head">
        <h2 className="admin-card-title">{title}</h2>
        {description && <p className="admin-card-description">{description}</p>}
      </header>
      <div className="admin-card-body">{children}</div>
    </section>
  );
}

export function TextInput({
  label,
  value,
  onChange,
  hint,
  placeholder,
  type = "text",
  maxLength,
  readOnly,
  autoComplete = "off",
  mono,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  placeholder?: string;
  type?: "text" | "email" | "url" | "password" | "tel";
  maxLength?: number;
  readOnly?: boolean;
  autoComplete?: string;
  mono?: boolean;
}) {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div className="admin-field">
      <label className="admin-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={cx("admin-input", mono && "admin-input-mono", readOnly && "admin-input-readonly")}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        readOnly={readOnly}
        autoComplete={autoComplete}
        aria-describedby={hint ? hintId : undefined}
        spellCheck={type === "text"}
      />
      {hint && (
        <p className="admin-hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  hint,
  placeholder,
  rows = 4,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
}) {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div className="admin-field">
      <label className="admin-label" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        className="admin-input admin-textarea"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        aria-describedby={hint ? hintId : undefined}
      />
      {hint && (
        <p className="admin-hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function SelectInput({
  label,
  value,
  onChange,
  options,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  hint?: string;
}) {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div className="admin-field">
      <label className="admin-label" htmlFor={id}>
        {label}
      </label>
      <div className="admin-select-wrap">
        <select
          id={id}
          className="admin-input admin-select"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={hint ? hintId : undefined}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </div>
      {hint && (
        <p className="admin-hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function HeadlineFields({
  value,
  onChange,
  leadLabel = "Lead line",
  accentLabel = "Red accent line",
}: {
  value: { lead: string; accent: string };
  onChange: (value: { lead: string; accent: string }) => void;
  leadLabel?: string;
  accentLabel?: string;
}) {
  return (
    <div className="admin-grid-2">
      <TextInput
        label={leadLabel}
        value={value.lead}
        onChange={(lead) => onChange({ ...value, lead })}
      />
      <TextInput
        label={accentLabel}
        value={value.accent}
        onChange={(accent) => onChange({ ...value, accent })}
        hint="Rendered in HIKADO red on the site."
      />
    </div>
  );
}

export function LinkFields({
  label,
  value,
  onChange,
  labelLabel = "Button label",
  hrefLabel = "Button link",
}: {
  label: string;
  value: { label: string; href: string };
  onChange: (value: { label: string; href: string }) => void;
  labelLabel?: string;
  hrefLabel?: string;
}) {
  return (
    <fieldset className="admin-fieldset">
      <legend className="admin-legend">{label}</legend>
      <div className="admin-grid-2">
        <TextInput
          label={labelLabel}
          value={value.label}
          onChange={(nextLabel) => onChange({ ...value, label: nextLabel })}
        />
        <TextInput
          label={hrefLabel}
          value={value.href}
          onChange={(href) => onChange({ ...value, href })}
          hint="Use an anchor such as #contact, or a full https:// URL."
          mono
        />
      </div>
    </fieldset>
  );
}

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ImageField({
  label = "Image",
  value,
  onChange,
  folder,
  hint,
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  folder: string;
  hint?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [previewBroken, setPreviewBroken] = useState(false);

  useEffect(() => {
    if (!error) return;

    // On a phone the image controls can sit below the fold. Bring the failure
    // message into view so a rejected HEIC/oversized photo is never silent.
    const timer = window.setTimeout(() => {
      const behavior: ScrollBehavior = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
        ? "auto"
        : "smooth";
      feedbackRef.current?.scrollIntoView({ block: "nearest", behavior });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [error]);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;

    setBusy(true);
    setError(null);
    setNotice(null);

    try {
      const result = await uploadSiteImage(file, folder);
      onChange(result.url);
      setPreviewBroken(false);

      const dimensions =
        result.width && result.height ? ` · ${result.width}×${result.height}` : "";
      setNotice(
        `Uploaded ${formatBytes(result.bytes)}${dimensions}. Save the page to publish it.`,
      );
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "The image could not be uploaded.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-image-field">
      <span className="admin-label">{label}</span>

      <div className="admin-image-grid">
        <div className="admin-image-preview">
          {value && !previewBroken ? (
            <img
              key={value}
              src={value}
              alt="Current image preview"
              onError={() => setPreviewBroken(true)}
            />
          ) : (
            <span className="admin-image-placeholder" aria-hidden="true">
              <ImageIcon size={26} />
              <span>No image</span>
            </span>
          )}
        </div>

        <div className="admin-image-controls">
          <TextInput
            label="Image URL"
            value={value}
            onChange={(next) => {
              setPreviewBroken(false);
              setNotice(null);
              onChange(next);
            }}
            placeholder="/images/hero.webp or https://…"
            hint={hint ?? "Paste an existing URL, or upload a new photograph below."}
            mono
          />

          <div className="admin-image-actions">
            <input
              ref={inputRef}
              type="file"
              accept="image/*,.heic,.heif"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                void handleFile(file);
              }}
            />
            <button
              type="button"
              className="admin-btn admin-btn-small"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
            >
              {busy ? (
                <Loader2 size={15} className="admin-spin" aria-hidden="true" />
              ) : (
                <Upload size={15} aria-hidden="true" />
              )}
              {busy ? "Uploading…" : value ? "Replace photo" : "Upload photo"}
            </button>

            {value && (
              <>
                <a
                  href={value}
                  target="_blank"
                  rel="noreferrer"
                  className="admin-btn admin-btn-small admin-btn-quiet"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  Open
                </a>
                <button
                  type="button"
                  className="admin-btn admin-btn-small admin-btn-quiet"
                  onClick={() => {
                    setPreviewBroken(false);
                    setNotice(null);
                    onChange("");
                  }}
                >
                  <Trash2 size={14} aria-hidden="true" />
                  Remove
                </button>
              </>
            )}
          </div>

          <p className="admin-hint">
            JPG, PNG, WebP, AVIF, HEIC or HEIF, up to 15 MB. Photos are resized
            to 2400px and converted before upload.
          </p>

          <div
            ref={feedbackRef}
            className="admin-upload-feedback"
            aria-live="polite"
          >
            {notice && <p className="admin-upload-status">{notice}</p>}
            {error && (
              <p className="admin-error admin-upload-error" role="alert">
                {error}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function StringListField({
  label,
  description,
  items,
  onChange,
  placeholder,
  addLabel = "Add line",
  rows,
  minItems = 0,
  maxItems,
}: {
  label: string;
  description?: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  addLabel?: string;
  rows?: number;
  minItems?: number;
  maxItems?: number;
}) {
  const updateAt = (index: number, value: string) => {
    onChange(items.map((item, itemIndex) => (itemIndex === index ? value : item)));
  };

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    onChange(next);
  };

  const remove = (index: number) => {
    if (items.length <= minItems) return;
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  };

  const canAdd = maxItems === undefined || items.length < maxItems;

  return (
    <div className="admin-list">
      <div className="admin-list-head">
        <div>
          <p className="admin-label">{label}</p>
          {description && <p className="admin-hint">{description}</p>}
        </div>
        <span className="admin-count">{items.length}</span>
      </div>

      <div className="admin-string-list">
        {items.map((item, index) => (
          <div className="admin-string-row" key={`${label}-${index}`}>
            {rows && rows > 1 ? (
              <textarea
                className="admin-input admin-textarea"
                value={item}
                rows={rows}
                placeholder={placeholder}
                aria-label={`${label} ${index + 1}`}
                onChange={(event) => updateAt(index, event.target.value)}
              />
            ) : (
              <input
                className="admin-input"
                value={item}
                placeholder={placeholder}
                aria-label={`${label} ${index + 1}`}
                onChange={(event) => updateAt(index, event.target.value)}
              />
            )}

            <div className="admin-row-tools">
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                aria-label={`Move ${label} ${index + 1} up`}
              >
                <ArrowUp size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => move(index, 1)}
                disabled={index === items.length - 1}
                aria-label={`Move ${label} ${index + 1} down`}
              >
                <ArrowDown size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="admin-icon-btn admin-icon-btn-danger"
                onClick={() => remove(index)}
                disabled={items.length <= minItems}
                aria-label={`Remove ${label} ${index + 1}`}
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="admin-add-btn"
        onClick={() => onChange([...items, ""])}
        disabled={!canAdd}
      >
        <Plus size={15} aria-hidden="true" />
        {addLabel}
      </button>
    </div>
  );
}

type ObjectItem = object;

export function ListEditor<T extends ObjectItem>({
  label,
  description,
  items,
  onChange,
  createItem,
  itemTitle,
  itemMeta,
  renderItem,
  addLabel,
  minItems = 0,
  getKey,
}: {
  label: string;
  description?: string;
  items: T[];
  onChange: (items: T[]) => void;
  createItem: () => T;
  itemTitle: (item: T, index: number) => string;
  itemMeta?: (item: T, index: number) => string;
  renderItem: (
    item: T,
    update: (patch: Partial<T>) => void,
    index: number,
  ) => ReactNode;
  addLabel: string;
  minItems?: number;
  getKey?: (item: T, index: number) => string;
}) {
  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    onChange(next);
  };

  const remove = (index: number) => {
    if (items.length <= minItems) return;
    if (!window.confirm("Remove this item? The change is applied when you save.")) {
      return;
    }
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div className="admin-list">
      <div className="admin-list-head">
        <div>
          <p className="admin-label">{label}</p>
          {description && <p className="admin-hint">{description}</p>}
        </div>
        <span className="admin-count">{items.length}</span>
      </div>

      <div className="admin-item-list">
        {items.map((item, index) => (
          <ItemCard
            key={getKey?.(item, index) ?? `${label}-${index}`}
            index={index}
            title={itemTitle(item, index)}
            meta={itemMeta?.(item, index)}
            defaultOpen={index === 0}
            onMoveUp={() => move(index, -1)}
            onMoveDown={() => move(index, 1)}
            onRemove={() => remove(index)}
            moveUpDisabled={index === 0}
            moveDownDisabled={index === items.length - 1}
            removeDisabled={items.length <= minItems}
          >
            {renderItem(
              item,
              (patch) => {
                onChange(
                  items.map((current, itemIndex) =>
                    itemIndex === index ? ({ ...current, ...patch } as T) : current,
                  ),
                );
              },
              index,
            )}
          </ItemCard>
        ))}
      </div>

      <button
        type="button"
        className="admin-add-btn"
        onClick={() => onChange([...items, createItem()])}
      >
        <Plus size={15} aria-hidden="true" />
        {addLabel}
      </button>
    </div>
  );
}

function ItemCard({
  index,
  title,
  meta,
  children,
  defaultOpen = false,
  onRemove,
  onMoveUp,
  onMoveDown,
  moveUpDisabled,
  moveDownDisabled,
  removeDisabled,
}: {
  index: number;
  title: string;
  meta?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  moveUpDisabled?: boolean;
  moveDownDisabled?: boolean;
  removeDisabled?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <article className="admin-item" data-open={open}>
      <div className="admin-item-head">
        <button
          type="button"
          className="admin-item-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="admin-item-index">{String(index + 1).padStart(2, "0")}</span>
          <span className="admin-item-copy">
            <span className="admin-item-title">{title.trim() || "Untitled"}</span>
            {meta && <span className="admin-item-meta">{meta}</span>}
          </span>
          <ChevronDown className="admin-item-chevron" size={17} aria-hidden="true" />
        </button>

        <div className="admin-row-tools">
          <button
            type="button"
            className="admin-icon-btn"
            onClick={onMoveUp}
            disabled={moveUpDisabled}
            aria-label={`Move ${title || "item"} up`}
          >
            <ArrowUp size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="admin-icon-btn"
            onClick={onMoveDown}
            disabled={moveDownDisabled}
            aria-label={`Move ${title || "item"} down`}
          >
            <ArrowDown size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn-danger"
            onClick={onRemove}
            disabled={removeDisabled}
            aria-label={`Remove ${title || "item"}`}
          >
            <Trash2 size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div className="admin-item-body" id={panelId}>
          {children}
        </div>
      )}
    </article>
  );
}
