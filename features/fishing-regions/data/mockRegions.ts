import type { Region, RegionStatus } from '../types/region.types';

export const REGION_STATUSES: RegionStatus[] = [
  'Restricted',
  'Allowed',
  'Prohibited',
];

export const INITIAL_REGIONS: Region[] = [
  {
    id: 'DZ-ALG-01',
    name: 'Bay of Algiers',
    province: 'Algiers Province',
    coast: 'Central coast',
    species: 'European sardine, round sardinella',
    status: 'Restricted',
  },
  {
    id: 'DZ-ORA-01',
    name: 'Gulf of Oran',
    province: 'Oran Province',
    coast: 'Western coast',
    species: 'European sardine',
    status: 'Allowed',
  },
  {
    id: 'DZ-ANN-01',
    name: 'Annaba Bay',
    province: 'Annaba Province',
    coast: 'Eastern coast',
    species: 'European hake',
    status: 'Prohibited',
  },
];

/** Common Algerian coastal species / combinations offered in the form. */
export const SPECIES_OPTIONS: string[] = [
  'European sardine, round sardinella',
  'European sardine',
  'Round sardinella',
  'European anchovy',
  'European hake',
  'Red mullet',
  'Gilthead seabream',
  'Common octopus',
  'Bluefin tuna',
  'Swordfish',
];
