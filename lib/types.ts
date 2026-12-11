export type Presence = "high" | "moderate" | "low";
export type FishingStatus = "allowed" | "restricted";

/** Inclusive month range, months are 1-12. May wrap around the year end (e.g. [11, 2]). */
export type MonthRange = readonly [start: number, end: number];

export interface Quota {
  value: number;
  unit: string;
}

export interface Fish {
  id: string;
  name: string;
  scientificName: string;
  image: string;
  /** Background tint behind the picture on cards. */
  imageTint: string;
  reproductionPeriod: MonthRange;
  /** null = protected species, fishing closed all year. */
  fishingSeason: MonthRange | null;
  /** Below this regional population, fishing is prohibited. */
  minimumPopulation: number;
}

/** A species as present in one specific region. */
export interface RegionSpecies {
  fishId: string;
  presenceLevel: Presence;
  population: number;
  maximumQuota: Quota;
}

export interface PlaceOfInterest {
  name: string;
  kind: "beach" | "port" | "cape";
}

export interface RegionRestriction {
  reason: string;
  orderedBy: "expert" | "administrator";
}

export interface Region {
  id: string;
  name: string;
  /** [latitude, longitude] */
  coordinates: readonly [lat: number, lng: number];
  availableSpecies: RegionSpecies[];
  /** Beaches, ports and capes of the region (searchable). */
  locations: PlaceOfInterest[];
  /** Extra closure set by an expert or administrator (pollution, environmental risk...). */
  restriction?: RegionRestriction;
}

export interface FishingDecision {
  status: FishingStatus;
  /** Why fishing is prohibited. Empty when allowed. */
  reasons: string[];
}
