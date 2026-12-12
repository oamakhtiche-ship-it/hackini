export type RegionStatus = 'Restricted' | 'Allowed' | 'Prohibited';

export type RegionStatusFilter = 'All' | RegionStatus;

export interface Region {
  /** e.g. DZ-ALG-01 */
  id: string;
  name: string;
  /** Province shown in the form and the detail card, e.g. "Algiers Province" */
  province: string;
  /** Coastal zone, e.g. "Central coast" */
  coast: string;
  /** Comma-separated species list, e.g. "European sardine, round sardinella" */
  species: string;
  status: RegionStatus;
}

/** Fields editable in the Add / Edit form. */
export type RegionFormValues = Pick<
  Region,
  'name' | 'province' | 'species' | 'status'
>;

/** Table format: "Algiers · Central coast" */
export function formatTableLocation(region: Region): string {
  const city = region.province.replace(/\s+Province$/i, '');
  return region.coast ? `${city} · ${region.coast}` : city;
}

/** Detail card format: "Algiers Province · Central coast" */
export function formatDetailLocation(region: Region): string {
  return region.coast ? `${region.province} · ${region.coast}` : region.province;
}
