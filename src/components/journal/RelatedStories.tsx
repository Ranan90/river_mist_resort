import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { JournalCard } from "@/components/journal/JournalCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getRelatedArticles, type JournalArticle } from "@/lib/journal";

type RelatedStoriesProps = {
  article: JournalArticle;
};

/** Three further stories, same category first. */
export function RelatedStories({ article }: RelatedStoriesProps) {
  const related = getRelatedArticles(article);

  if (related.length === 0) return null;

  return (
    <section
      aria-labelledby="related-stories-heading"
      className="border-t border-forest/10 bg-ivory-soft py-20 lg:py-28"
    >
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Keep reading</Eyebrow>
            <h2
              id="related-stories-heading"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.05] tracking-[-0.01em] text-forest"
            >
              Related <span className="italic">Stories</span>
            </h2>
          </div>

          <Link
            href="/journal"
            className="group inline-flex items-center gap-2 border-b border-forest/25 pb-1 text-[9px] uppercase tracking-[0.28em] text-forest/70 transition-colors duration-300 hover:border-gold hover:text-forest"
          >
            All Stories
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.4}
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {related.map((item) => (
            <JournalCard key={item.slug} article={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
