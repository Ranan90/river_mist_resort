import {
  CarFront,
  Coffee,
  Compass,
  Laptop,
  Trees,
  Users,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";

import type { Accommodation, Facility } from "@/types";

/**
 * Verified resort information supplied by the client.
 * Do not add facilities, room types or claims that are not listed here.
 */
export const accommodation: Accommodation[] = [
  { title: "One premium suite", detail: "River view" },
  { title: "Two normal suites" },
  { title: "Air-conditioned rooms" },
];

export const facilities: Facility[] = [
  { label: "River-view balcony and patio", icon: Trees },
  { label: "High-speed Wi-Fi", icon: Wifi },
  { label: "Complimentary breakfast", icon: Coffee },
  { label: "Spacious dining and seating area", icon: UtensilsCrossed },
  { label: "Onsite car parking", icon: CarFront },
  { label: "Sightseeing on demand", icon: Compass },
  { label: "Workspaces", icon: Laptop },
  { label: "Collaborative lounges", icon: Users },
];
