import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JournalArticleDetail } from "@/components/journal/JournalArticleDetail";
import { getJournalArticle, journalArticles } from "@/lib/journal";
import { siteConfig } from "@/lib/site";

type JournalArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return journalArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: JournalArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);

  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/journal/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${article.title} | ${siteConfig.name}`,
      description: article.excerpt,
      locale: siteConfig.locale,
      images: [
        {
          url: article.image.src,
          width: article.image.width,
          height: article.image.height,
          alt: article.image.alt,
        },
      ],
    },
  };
}

export default async function JournalArticlePage({
  params,
}: JournalArticlePageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);

  if (!article) notFound();

  return <JournalArticleDetail article={article} />;
}
