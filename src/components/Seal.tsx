type SealProps = {
  className?: string;
  chars?: string;
  label?: string;
};

export function Seal({ className = "", chars = "光道", label }: SealProps) {
  return (
    <span
      className={`seal ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {chars.split("").map((char, index) => (
        <span key={`${char}-${index}`} aria-hidden="true">
          {char}
        </span>
      ))}
    </span>
  );
}
