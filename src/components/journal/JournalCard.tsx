import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { formatJournalDate, type JournalArticle } from "@/lib/journal";

type JournalCardProps = {
  article: JournalArticle;
};

/**
 * Standard editorial card used by the index grid and the related-story rail.
 * The whole card is one link so keyboard users get a single, predictable stop.
 */
export function JournalCard({ article }: JournalCardProps) {
  return (
    <article>
      <Link
        href={`/journal/${article.slug}`}
        className="group block focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-beige">
          <Image
            src={article.image.src}
            alt={article.image.alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
            style={{ objectPosition: article.image.position ?? "50% 50%" }}
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
          />

          <span
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-forest-deep/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
          />

          <span
            aria-hidden="true"
            className="absolute right-4 top-4 inline-flex h-8 w-8 translate-y-1 items-center justify-center border border-ivory/30 bg-forest-deep/25 text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          >
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
          </span>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="text-[9px] uppercase tracking-[0.28em] text-olive">
              {article.category}
            </p>

            {article.date ? (
              <time
                dateTime={article.date}
                className="text-[9px] uppercase tracking-[0.2em] text-muted/60"
              >
                {formatJournalDate(article.date)}
              </time>
            ) : null}
          </div>

          <h3 className="mt-3 font-display text-[1.55rem] font-light leading-[1.12] text-forest transition-colors duration-300 group-hover:text-forest/75">
            {article.title}
          </h3>

          <p className="mt-3 line-clamp-3 text-[13.5px] leading-[1.85] text-muted">
            {article.excerpt}
          </p>

          <span className="mt-5 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.28em] text-forest/70 transition-colors duration-300 group-hover:text-forest">
            Read Story
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.4}
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
