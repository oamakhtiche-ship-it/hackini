import type { Fish, FishingDecision, MonthRange, Region, RegionSpecies } from "./types";
import { formatNumber, formatRange } from "./format";

/** True when `month` (1-12) falls in the inclusive range, handling year wrap (e.g. Nov - Feb). */
export function monthInRange(month: number, range: MonthRange | null): boolean {
  if (!range) return false;
  const [start, end] = range;
  return start <= end ? month >= start && month <= end : month >= start || month <= end;
}

export function getRegionSpecies(fish: Fish, region: Region): RegionSpecies | undefined {
  return region.availableSpecies.find((s) => s.fishId === fish.id);
}

/**
 * Decide whether fishing `fish` in `region` is allowed in `month` (1-12).
 * Presence of a species never means permission: every rule below can prohibit fishing,
 * and every rule that applies adds a human-readable reason.
 *
 *  1. Protected species (no fishing season at all)
 *  2. Reproduction period of the species
 *  3. Regional population below the species' minimum threshold
 *  4. Region closed by an expert / administrator (pollution, environmental risk...)
 *  5. Outside the fishing season
 *
 * A species can be allowed in one region and prohibited in another because rules 3 and 4
 * depend on the region. Replace this function's inputs with FastAPI data later; the rules stay.
 */
export function getFishingDecision(fish: Fish, region: Region, month: number): FishingDecision {
  const reasons: string[] = [];
  const entry = getRegionSpecies(fish, region);
  const spawning = monthInRange(month, fish.reproductionPeriod);

  if (!fish.fishingSeason) {
    reasons.push("Protected species: fishing is prohibited all year");
  }
  if (spawning) {
    reasons.push(`Reproduction period (${formatRange(fish.reproductionPeriod)}): fishing is prohibited`);
  }
  if (!entry) {
    reasons.push("Species not reported in this region");
  } else if (entry.population < fish.minimumPopulation) {
    reasons.push(
      `Population (${formatNumber(entry.population)}) is below the minimum threshold (${formatNumber(fish.minimumPopulation)})`,
    );
  }
  if (region.restriction) {
    reasons.push(`Region closed by ${region.restriction.orderedBy}: ${region.restriction.reason}`);
  }
  if (fish.fishingSeason && !spawning && !monthInRange(month, fish.fishingSeason)) {
    reasons.push(`Outside the fishing season (${formatRange(fish.fishingSeason)})`);
  }

  return { status: reasons.length ? "restricted" : "allowed", reasons };
}
