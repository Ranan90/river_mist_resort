import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import type { JournalArticle } from "@/lib/journal";

type JournalFeaturedProps = {
  article: JournalArticle;
};

/**
 * The lead story. Deliberately larger and quieter than the grid: one
 * photograph, one title, and a single link.
 */
export function JournalFeatured({ article }: JournalFeaturedProps) {
  return (
    <article className="border-t border-forest/15 pt-8 lg:pt-10">
      <Link
        href={`/journal/${article.slug}`}
        className="group grid gap-8 focus-visible:outline-offset-4 lg:grid-cols-12 lg:items-center lg:gap-12"
      >
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden bg-beige sm:aspect-[16/11] lg:aspect-[4/5]">
            <Image
              src={article.image.src}
              alt={article.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 56vw, 100vw"
              quality={90}
              style={{ objectPosition: article.image.position ?? "50% 50%" }}
              className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.025]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-forest-deep/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <Eyebrow>Featured Story</Eyebrow>

          <p className="mt-6 text-[9px] uppercase tracking-[0.28em] text-olive">
            {article.category}
          </p>

          <h3 className="mt-4 font-display text-[clamp(2.15rem,3.8vw,3.7rem)] font-light leading-[1.02] tracking-[-0.01em] text-forest transition-colors duration-300 group-hover:text-forest/75">
            {article.title}
          </h3>

          <p className="mt-6 max-w-lg text-[14.5px] leading-[1.95] text-muted">
            {article.excerpt}
          </p>

          <span className="mt-8 inline-flex items-center gap-3 border-b border-forest/25 pb-1 text-[9px] uppercase tracking-[0.28em] text-forest transition-colors duration-300 group-hover:border-gold">
            Read Story
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.4}
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
