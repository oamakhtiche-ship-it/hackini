import type { Fish, PlaceOfInterest, Region } from "./types";

export interface RegionMatch {
  region: Region;
  /** Set when the match came from a beach / port / cape name instead of the region name. */
  place?: PlaceOfInterest;
}

export interface SearchResult {
  fish: Fish[];
  regions: RegionMatch[];
}

const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

/** Search fish (name, scientific name), regions, and their beaches / ports / capes. */
export function searchCatalog(query: string, fish: Fish[], regions: Region[]): SearchResult {
  const q = normalize(query);
  if (!q) return { fish, regions: [] };

  const matchedFish = fish.filter((f) => normalize(`${f.name} ${f.scientificName}`).includes(q));

  const matchedRegions: RegionMatch[] = [];
  for (const region of regions) {
    if (normalize(region.name).includes(q)) {
      matchedRegions.push({ region });
      continue;
    }
    const place = region.locations.find((l) => normalize(l.name).includes(q));
    if (place) matchedRegions.push({ region, place });
  }
  return { fish: matchedFish, regions: matchedRegions };
}
