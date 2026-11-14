import Link from "next/link";

export type Crumb = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: Crumb[];
  /** `dark` sits on imagery/forest, `light` on ivory. */
  tone?: "dark" | "light";
};

/**
 * Small structural breadcrumb. The final item is the current page and is not
 * a link; earlier items remain navigable.
 */
export function Breadcrumb({ items, tone = "light" }: BreadcrumbProps) {
  const base =
    tone === "dark"
      ? "text-ivory/55"
      : "text-muted/80";
  const link =
    tone === "dark"
      ? "text-ivory/70 transition-colors duration-300 hover:text-ivory"
      : "text-muted transition-colors duration-300 hover:text-foreground";
  const current = tone === "dark" ? "text-ivory" : "text-foreground";

  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-2.5 text-[9px] uppercase tracking-[0.26em] ${base}`}>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2.5">
            {index > 0 ? (
              <span aria-hidden="true" className="opacity-50">
                /
              </span>
            ) : null}

            {item.href ? (
              <Link href={item.href} className={link} prefetch={false}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={current}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
