import type { AttractionImageCredit } from "@/types";

type PhotoCreditProps = {
  credit: AttractionImageCredit;
  /** `dark` is for credits placed over a photograph. */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Small, unobtrusive attribution required by the photograph's reuse licence.
 * Both the author and the licence link back to their sources.
 */
export function PhotoCredit({
  credit,
  tone = "light",
  className = "",
}: PhotoCreditProps) {
  const colour = tone === "dark" ? "text-ivory/45" : "text-muted/60";
  const linkColour =
    tone === "dark" ? "hover:text-ivory/80" : "hover:text-foreground";

  return (
    <span
      className={`text-[8px] uppercase tracking-[0.18em] ${colour} ${className}`}
    >
      Photo:{" "}
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noreferrer"
        className={`underline underline-offset-2 transition-colors ${linkColour}`}
      >
        {credit.author}
      </a>{" "}
      /{" "}
      <a
        href={credit.licenseUrl}
        target="_blank"
        rel="noreferrer"
        className={`underline underline-offset-2 transition-colors ${linkColour}`}
      >
        {credit.license}
      </a>
    </span>
  );
}
