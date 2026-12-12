export type ConservationStatus =
  | "Least Concern"
  | "Near Threatened"
  | "Vulnerable"
  | "Endangered"
  | "Critically Endangered";

/** One fish that can be chosen when adding a species */
export interface FishCatalogEntry {
  id: string; // slug, also the image file name
  commonName: string;
  scientificName: string;
  image: string; // path inside /public, e.g. "/fish/european-sardine.png"
  reproductionPeriod: string;
  conservationStatus: ConservationStatus;
  defaultRegions: string[]; // wilaya names, as in lib/locations.ts
}

/** A species record saved in the platform */
export interface Species {
  id: string;
  commonName: string;
  scientificName: string;
  image: string;
  reproductionPeriod: string;
  conservationStatus: ConservationStatus;
  regions: string[]; // wilaya names, as in lib/locations.ts
}

export type FormMode = "view" | "edit" | "create";