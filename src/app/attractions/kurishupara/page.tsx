import type { Metadata } from "next";

import { AttractionDetail } from "@/components/attractions/AttractionDetail";
import { attractionMetadata } from "@/lib/attraction-metadata";
import { requireAttraction } from "@/lib/attractions";

const attraction = requireAttraction("kurishupara");

export const metadata: Metadata = attractionMetadata(attraction);

export default function KurishuparaPage() {
  return <AttractionDetail attraction={attraction} />;
}
