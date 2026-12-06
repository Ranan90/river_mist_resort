import type { Metadata } from "next";

import { JournalClosing } from "@/components/journal/JournalClosing";
import { JournalHero } from "@/components/journal/JournalHero";
import { JournalStories } from "@/components/journal/JournalStories";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { journalArticles } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Stories from RiverMist Resort, Nilambur — quiet days by the Kuthirapuzha, the garden, the table, special moments and life around the river.",
  keywords: [
    "RiverMist Journal",
    "RiverMist Resort stories",
    "Nilambur resort journal",
    "Kerala riverside resort stories",
    "Nilambur travel journal",
    "RiverMist guest stories",
  ],
  alternates: {
    canonical: "/journal",
  },
  openGraph: {
    type: "website",
    title: "The RiverMist Journal | RiverMist Resort",
    description:
      "Stories from RiverMist Resort, Nilambur — quiet days by the Kuthirapuzha, the garden, the table, special moments and life around the river.",
    locale: "en_IN",
  },
};

export default function JournalPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <JournalHero />
        <JournalStories articles={journalArticles} />
        <JournalClosing />
      </main>
    </>
  );
}
