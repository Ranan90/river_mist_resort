import type { AttractionInfoField } from "@/types";

/**
 * "At a glance" definition list.
 *
 * Any field without a verified value renders as "Information to be confirmed",
 * which keeps unverified operational details honest and easy to spot.
 */
export function InfoList({ fields }: { fields: AttractionInfoField[] }) {
  return (
    <dl className="mt-6 divide-y divide-border border-t border-border">
      {fields.map((field) => (
        <div
          key={field.label}
          className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <dt className="text-[10px] uppercase tracking-[0.2em] text-olive">
            {field.label}
          </dt>
          <dd
            className={`text-sm leading-snug sm:max-w-[58%] sm:text-right ${
              field.value
                ? "text-foreground"
                : "italic text-muted/85"
            }`}
          >
            {field.value ?? "Information to be confirmed"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
