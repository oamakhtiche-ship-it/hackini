import { COASTAL_LOCATIONS } from "@/lib/locations";
import type { ConservationStatus, Species } from "../types";
import { findCatalogEntry, speciesFromCatalog } from "./fishCatalog";

function fromCatalog(id: string, regions?: string[]): Species {
  const entry = findCatalogEntry(id);
  if (!entry) throw new Error(`Unknown fish in catalog: ${id}`);
  return speciesFromCatalog(entry, regions);
}

export const INITIAL_SPECIES: Species[] = [
  fromCatalog("european-sardine", ["Algiers", "Oran"]),
  fromCatalog("round-sardinella", ["Algiers"]),
  fromCatalog("european-hake", ["Annaba"]),
];

export const CONSERVATION_STATUSES: ConservationStatus[] = [
  "Least Concern",
  "Near Threatened",
  "Vulnerable",
  "Endangered",
  "Critically Endangered",
];

// Coastal wilayas, straight from lib/locations.ts (west to east)
export const REGION_OPTIONS: string[] = Object.keys(COASTAL_LOCATIONS);

export const EMPTY_SPECIES: Species = {
  id: "",
  commonName: "",
  scientificName: "",
  image: "",
  reproductionPeriod: "",
  conservationStatus: "Least Concern",
  regions: [],
};