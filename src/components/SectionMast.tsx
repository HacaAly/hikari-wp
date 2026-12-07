type SectionMastProps = {
  label: string;
  right: string;
  tone?: "dark" | "light";
};

export function SectionMast({ label, right, tone = "light" }: SectionMastProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={`flex items-center justify-between gap-4 border-b pb-3 ${
        isDark ? "border-line-dark" : "border-line-light"
      }`}
    >
      <span
        className={`meta text-[0.6875rem] ${isDark ? "text-smoke" : "text-ash"}`}
      >
        {label}
      </span>
      <span
        className={`jp text-[0.8rem] tracking-[0.22em] ${
          isDark ? "text-paper/60" : "text-ash"
        }`}
        aria-hidden="true"
      >
        {right}
      </span>
    </div>
  );
}
