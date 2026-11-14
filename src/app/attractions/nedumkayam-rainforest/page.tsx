import type { Metadata } from "next";

import { AttractionDetail } from "@/components/attractions/AttractionDetail";
import { attractionMetadata } from "@/lib/attraction-metadata";
import { requireAttraction } from "@/lib/attractions";

const attraction = requireAttraction("nedumkayam-rainforest");

export const metadata: Metadata = attractionMetadata(attraction);

export default function NedumkayamRainforestPage() {
  return <AttractionDetail attraction={attraction} />;
}
