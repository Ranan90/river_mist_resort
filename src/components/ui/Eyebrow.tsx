import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Small uppercase section label with a short rule.
 * `light` is for ivory backgrounds, `dark` is for forest/image backgrounds.
 */
export function Eyebrow({
  children,
  tone = "light",
  className = "",
}: EyebrowProps) {
  return (
    <p
      className={`eyebrow ${tone === "dark" ? "text-gold" : "text-olive"} ${className}`}
    >
      <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
      {children}
    </p>
  );
}
