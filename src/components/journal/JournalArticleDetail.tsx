import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Breadcrumb } from "@/components/attractions/Breadcrumb";
import { RelatedStories } from "@/components/journal/RelatedStories";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  formatJournalDate,
  journalReadingTime,
  type JournalArticle,
} from "@/lib/journal";

type JournalArticleDetailProps = {
  article: JournalArticle;
};

/**
 * Shared reading layout for every Journal story.
 *
 * The cover keeps its natural orientation: portrait photographs sit in a
 * narrower column, landscape photographs run the full measure. The body is
 * capped at a comfortable reading width, with a quiet metadata rail alongside.
 */
export function JournalArticleDetail({ article }: JournalArticleDetailProps) {
  const isPortrait = article.image.height > article.image.width;
  const readingTime = journalReadingTime(article);

  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <article>
          <header className="relative isolate overflow-hidden bg-forest-deep pb-28 pt-32 sm:pb-32 sm:pt-36 lg:pb-36 lg:pt-40">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-gold/5 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/30 to-transparent"
            />

            <div className="container-page relative">
              <Breadcrumb
                tone="dark"
                items={[
                  { label: "Home", href: "/" },
                  { label: "Journal", href: "/journal" },
                  { label: article.title },
                ]}
              />

              <div className="mt-10 max-w-4xl">
                <Eyebrow tone="dark">{article.category}</Eyebrow>

                <h1 className="hero-rise mt-6 font-display text-[clamp(2.55rem,6vw,5.4rem)] font-light leading-[0.98] tracking-[-0.012em] text-ivory">
                  {article.title}
                </h1>

                <p className="mt-7 max-w-2xl text-sm leading-[1.9] text-ivory/65">
                  {article.excerpt}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-[9px] uppercase tracking-[0.28em] text-ivory/45">
                  {article.date ? (
                    <>
                      <time dateTime={article.date}>
                        {formatJournalDate(article.date)}
                      </time>
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-gold/60"
                      />
                    </>
                  ) : null}

                  <span>
                    {article.placeholder
                      ? "Story text pending"
                      : `${readingTime} min read`}
                  </span>

                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-gold/60"
                  />

                  <span>Nilambur · Kerala</span>
                </div>
              </div>
            </div>
          </header>

          <div className="bg-ivory">
            <div className="container-page">
              <figure
                className={`relative -mt-14 sm:-mt-20 lg:-mt-24 ${
                  isPortrait ? "mx-auto max-w-2xl" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-beige ${
                    isPortrait
                      ? "aspect-[4/5]"
                      : "aspect-[16/10] sm:aspect-[16/9]"
                  }`}
                >
                  <Image
                    src={article.image.src}
                    alt={article.image.alt}
                    fill
                    priority
                    sizes={
                      isPortrait
                        ? "(min-width: 768px) 42rem, 100vw"
                        : "100vw"
                    }
                    quality={90}
                    style={{
                      objectPosition: article.image.position ?? "50% 50%",
                    }}
                    className="object-cover"
                  />
                </div>

                {article.photoCredit ? (
                  <figcaption className="mt-3 text-[9px] uppercase tracking-[0.24em] text-muted/60">
                    {article.photoCredit}
                  </figcaption>
                ) : null}
              </figure>
            </div>
          </div>

          <section
            aria-labelledby="article-body-heading"
            className="bg-ivory py-16 sm:py-20 lg:py-28"
          >
            <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
              <aside className="lg:col-span-3">
                <div className="lg:sticky lg:top-28">
                  <Eyebrow>In this story</Eyebrow>

                  <dl className="mt-6 border-t border-forest/15">
                    <div className="flex items-baseline justify-between gap-4 border-b border-forest/10 py-4">
                      <dt className="text-[9px] uppercase tracking-[0.24em] text-olive">
                        Category
                      </dt>
                      <dd className="max-w-[9rem] text-right font-display text-lg leading-tight text-forest">
                        {article.category}
                      </dd>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 border-b border-forest/10 py-4">
                      <dt className="text-[9px] uppercase tracking-[0.24em] text-olive">
                        Setting
                      </dt>
                      <dd className="text-right font-display text-lg leading-tight text-forest">
                        RiverMist,
                        <br />
                        Nilambur
                      </dd>
                    </div>

                    {article.placeholder ? (
                      <div className="flex items-baseline justify-between gap-4 py-4">
                        <dt className="text-[9px] uppercase tracking-[0.24em] text-olive">
                          Status
                        </dt>
                        <dd className="text-right text-[10px] uppercase tracking-[0.18em] text-gold">
                          Text pending
                        </dd>
                      </div>
                    ) : (
                      <div className="flex items-baseline justify-between gap-4 py-4">
                        <dt className="text-[9px] uppercase tracking-[0.24em] text-olive">
                          Reading
                        </dt>
                        <dd className="font-display text-lg leading-tight text-forest">
                          {readingTime} min
                        </dd>
                      </div>
                    )}
                  </dl>

                  <Link
                    href="/journal"
                    className="group mt-8 inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.26em] text-olive transition-colors duration-300 hover:text-forest"
                  >
                    <ArrowLeft
                      aria-hidden="true"
                      strokeWidth={1.4}
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                    />
                    Back to Journal
                  </Link>
                </div>
              </aside>

              <div className="lg:col-span-7 lg:col-start-5">
                <h2 id="article-body-heading" className="sr-only">
                  {article.title}
                </h2>

                <div className="space-y-6">
                  {article.body.map((block, index) => {
                    if (block.type === "heading") {
                      return (
                        <h3
                          key={`heading-${index}`}
                          className="pt-4 font-display text-[clamp(1.65rem,2.7vw,2.15rem)] font-light leading-[1.15] text-forest"
                        >
                          {block.text}
                        </h3>
                      );
                    }

                    return (
                      <p
                        key={`paragraph-${index}`}
                        className={`text-[15px] leading-[1.95] text-muted ${
                          !article.placeholder && index === 0
                            ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[3.8rem] first-letter:font-light first-letter:leading-[0.72] first-letter:text-forest"
                            : ""
                        }`}
                      >
                        {block.text}
                      </p>
                    );
                  })}
                </div>

                {article.placeholder ? (
                  <div
                    className={`border border-gold/40 bg-ivory-soft p-7 sm:p-9 ${
                      article.body.length > 0 ? "mt-10" : ""
                    }`}
                  >
                    <p className="eyebrow text-gold">
                      <span
                        aria-hidden="true"
                        className="h-px w-8 bg-current opacity-60"
                      />
                      Story text pending
                    </p>

                    <p className="mt-6 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-[1.15] text-forest">
                      The full story is not yet available.
                    </p>

                    <p className="mt-4 text-[15px] leading-[1.95] text-muted">
                      {article.placeholder}
                    </p>
                  </div>
                ) : null}

                <div className="mt-12 flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="h-px w-10 bg-gold/60"
                  />
                  <span className="text-[9px] uppercase tracking-[0.28em] text-olive">
                    The RiverMist Journal
                  </span>
                </div>

                <div className="mt-8 border-t border-forest/15 pt-8">
                  <Link
                    href="/journal"
                    className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-olive transition-colors duration-300 hover:text-forest"
                  >
                    <ArrowLeft
                      aria-hidden="true"
                      strokeWidth={1.4}
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                    />
                    Back to Journal
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <RelatedStories article={article} />
        </article>
      </main>
    </>
  );
}
