"use client";

import { useState } from "react";

import { JournalCard } from "@/components/journal/JournalCard";
import { JournalFeatured } from "@/components/journal/JournalFeatured";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  journalCategories,
  type JournalArticle,
  type JournalCategoryFilter,
} from "@/lib/journal";

type JournalStoriesProps = {
  articles: JournalArticle[];
};

/**
 * The Journal index.
 *
 * The featured story sits above the grid while "All Stories" is selected. When
 * a category is chosen, the featured story joins the grid if it belongs to that
 * category, so filtering never hides a matching article.
 */
export function JournalStories({ articles }: JournalStoriesProps) {
  const [active, setActive] = useState<JournalCategoryFilter>("All Stories");

  const featured = articles.find((article) => article.featured) ?? articles[0];

  const visibleArticles =
    active === "All Stories"
      ? articles.filter((article) => article.slug !== featured?.slug)
      : articles.filter((article) => article.category === active);

  const counts = articles.reduce<Record<string, number>>((total, article) => {
    total[article.category] = (total[article.category] ?? 0) + 1;
    return total;
  }, {});

  return (
    <section
      aria-labelledby="journal-stories-heading"
      className="bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-forest/10 pb-6">
          <div>
            <Eyebrow>The Stories</Eyebrow>
            <h2
              id="journal-stories-heading"
              className="mt-4 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-light leading-[1.05] tracking-[-0.01em] text-forest"
            >
              Stories from
              <span className="italic"> RiverMist</span>
            </h2>
          </div>

          <p className="text-[9px] uppercase leading-[1.9] tracking-[0.28em] text-olive">
            {articles.length} stories
            <br />
            Read slowly
          </p>
        </div>

        {active === "All Stories" && featured ? (
          <div className="mt-10 lg:mt-12">
            <JournalFeatured article={featured} />
          </div>
        ) : null}

        <div className="mt-14 lg:mt-20">
          <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:overflow-visible sm:px-0">
            <div
              role="group"
              aria-label="Filter stories by category"
              className="flex w-max gap-2 sm:w-auto sm:flex-wrap"
            >
              {journalCategories.map((category) => {
                const selected = active === category;
                const count =
                  category === "All Stories"
                    ? articles.length
                    : (counts[category] ?? 0);

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActive(category)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-2.5 border px-4 py-2.5 text-[9px] uppercase tracking-[0.24em] transition-colors duration-300 ${
                      selected
                        ? "border-forest bg-forest text-ivory"
                        : "border-forest/15 text-forest/65 hover:border-forest/40 hover:text-forest"
                    }`}
                  >
                    {category}
                    <span
                      className={`text-[8px] ${
                        selected ? "text-gold" : "text-olive/60"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p
            role="status"
            aria-live="polite"
            className="sr-only"
          >
            Showing {visibleArticles.length}{" "}
            {visibleArticles.length === 1 ? "story" : "stories"}
            {active === "All Stories" ? "" : ` in ${active}`}.
          </p>

          {visibleArticles.length > 0 ? (
            <div className="mt-10 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
              {visibleArticles.map((article) => (
                <JournalCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <p className="mt-12 border-t border-forest/15 pt-8 font-display text-2xl font-light text-muted">
              No stories in this category yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
