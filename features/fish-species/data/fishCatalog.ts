import type { FishCatalogEntry, Species } from "../types";

// Images live in /public/fish/<id>.<ext>. Default extension is png.
const img = (id: string, ext = "png") => `/fish/${id}.${ext}`;

/**
 * Starter list of fish caught in the Algerian Mediterranean.
 * Reproduction periods, statuses and default regions are placeholders:
 * check them against your fisheries data / IUCN before publishing.
 * Region names must match the keys in lib/locations.ts.
 * Add new fish by adding an entry.
 */
export const FISH_CATALOG: FishCatalogEntry[] = [
  {
    id: "european-sardine",
    commonName: "European sardine",
    scientificName: "Sardina pilchardus",
    image: img("european-sardine"),
    reproductionPeriod: "October–March",
    conservationStatus: "Least Concern",
    defaultRegions: ["Algiers", "Oran"],
  },
  {
    id: "round-sardinella",
    commonName: "Round sardinella",
    scientificName: "Sardinella aurita",
    image: img("round-sardinella"),
    reproductionPeriod: "June–September",
    conservationStatus: "Least Concern",
    defaultRegions: ["Algiers"],
  },
  {
    id: "european-hake",
    commonName: "European hake",
    scientificName: "Merluccius merluccius",
    image: img("european-hake"),
    reproductionPeriod: "December–March",
    conservationStatus: "Least Concern",
    defaultRegions: ["Annaba"],
  },
  {
    id: "european-anchovy",
    commonName: "European anchovy",
    scientificName: "Engraulis encrasicolus",
    image: img("european-anchovy"),
    reproductionPeriod: "May–September",
    conservationStatus: "Least Concern",
    defaultRegions: ["Oran"],
  },
  {
    id: "atlantic-bluefin-tuna",
    commonName: "Atlantic bluefin tuna",
    scientificName: "Thunnus thynnus",
    image: img("atlantic-bluefin-tuna"),
    reproductionPeriod: "May–July",
    conservationStatus: "Least Concern",
    defaultRegions: ["Annaba"],
  },
  {
    id: "swordfish",
    commonName: "Swordfish",
    scientificName: "Xiphias gladius",
    image: img("swordfish"),
    reproductionPeriod: "June–August",
    conservationStatus: "Least Concern",
    defaultRegions: ["Oran"],
  },
  {
    id: "gilthead-seabream",
    commonName: "Gilthead seabream",
    scientificName: "Sparus aurata",
    image: img("gilthead-seabream"),
    reproductionPeriod: "October–December",
    conservationStatus: "Least Concern",
    defaultRegions: ["Algiers"],
  },
  {
    id: "european-seabass",
    commonName: "European seabass",
    scientificName: "Dicentrarchus labrax",
    image: img("european-seabass"),
    reproductionPeriod: "December–March",
    conservationStatus: "Least Concern",
    defaultRegions: ["Algiers"],
  },
  {
    id: "common-dentex",
    commonName: "Common dentex",
    scientificName: "Dentex dentex",
    image: img("common-dentex"),
    reproductionPeriod: "March–June",
    conservationStatus: "Vulnerable",
    defaultRegions: ["Oran"],
  },
  {
    id: "striped-red-mullet",
    commonName: "Striped red mullet",
    scientificName: "Mullus surmuletus",
    image: img("striped-red-mullet"),
    reproductionPeriod: "April–July",
    conservationStatus: "Least Concern",
    defaultRegions: ["Annaba"],
  },
  {
    id: "common-pandora",
    commonName: "Common pandora",
    scientificName: "Pagellus erythrinus",
    image: img("common-pandora"),
    reproductionPeriod: "May–August",
    conservationStatus: "Least Concern",
    defaultRegions: ["Algiers"],
  },
  {
    id: "dusky-grouper",
    commonName: "Dusky grouper",
    scientificName: "Epinephelus marginatus",
    image: img("dusky-grouper"),
    reproductionPeriod: "June–September",
    conservationStatus: "Endangered",
    defaultRegions: ["Oran"],
  },
];

export function findCatalogEntry(id: string): FishCatalogEntry | undefined {
  return FISH_CATALOG.find((entry) => entry.id === id);
}

/** Turn a catalog entry into a saved species record */
export function speciesFromCatalog(
  entry: FishCatalogEntry,
  regions: string[] = entry.defaultRegions,
): Species {
  return {
    id: entry.id,
    commonName: entry.commonName,
    scientificName: entry.scientificName,
    image: entry.image,
    reproductionPeriod: entry.reproductionPeriod,
    conservationStatus: entry.conservationStatus,
    regions: [...regions],
  };
}