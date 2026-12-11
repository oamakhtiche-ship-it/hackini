import type { Presence, Region, RegionSpecies } from "../types";

// SAMPLE DATA: invented for the demo (presence, populations, quotas, closures, places).
// Replace with real data or load it from the FastAPI backend.

const H: Presence = "high", M: Presence = "moderate", L: Presence = "low";
const sp = (fishId: string, presenceLevel: Presence, population: number, value: number, unit = "kg / day"): RegionSpecies =>
  ({ fishId, presenceLevel, population, maximumQuota: { value, unit } });
const tuna = (p: Presence, pop: number, n: number) => sp("thon-rouge", p, pop, n, "fish / season");
const coral = (p: Presence, pop: number) => sp("corail-rouge", p, pop, 0, "kg / permit");

export const REGIONS: Region[] = [
  {
    id: "tlemcen", name: "Tlemcen", coordinates: [35.10, -1.95],
    locations: [{ name: "Honaïne", kind: "port" }, { name: "Marsa Ben M'Hidi", kind: "port" }],
    availableSpecies: [sp("dorade", L, 3200, 10), sp("sardine", L, 30000, 200), sp("bar", L, 2500, 8)],
  },
  {
    id: "ain-temouchent", name: "Aïn Témouchent", coordinates: [35.45, -1.15],
    locations: [{ name: "Bouzedjar", kind: "beach" }, { name: "Terga", kind: "beach" }],
    availableSpecies: [sp("dorade", L, 4300, 10), sp("sardine", M, 52000, 300), sp("bar", L, 3100, 8), sp("crevette", L, 6000, 30)],
  },
  {
    id: "oran", name: "Oran", coordinates: [35.75, -0.65],
    locations: [{ name: "Les Andalouses", kind: "beach" }, { name: "Aïn El Turck", kind: "beach" }, { name: "Kristel", kind: "beach" }, { name: "Port d'Oran", kind: "port" }],
    availableSpecies: [sp("dorade", M, 5500, 15), sp("sardine", M, 70000, 400), sp("crevette", M, 9000, 40), sp("bar", M, 3800, 12)],
  },
  {
    id: "mostaganem", name: "Mostaganem", coordinates: [35.98, 0.10],
    locations: [{ name: "Salamandre", kind: "beach" }, { name: "Les Sablettes", kind: "beach" }],
    availableSpecies: [sp("dorade", M, 5200, 15), sp("sardine", M, 65000, 400), sp("crevette", L, 5000, 30)],
  },
  {
    id: "chlef", name: "Chlef", coordinates: [36.50, 1.30],
    locations: [{ name: "Ténès", kind: "port" }, { name: "Sidi Abderrahmane", kind: "beach" }],
    availableSpecies: [sp("dorade", L, 3600, 10), sp("sardine", M, 56000, 300), sp("bar", L, 2800, 8)],
  },
  {
    id: "tipaza", name: "Tipaza", coordinates: [36.62, 2.40],
    locations: [{ name: "Chenoua", kind: "beach" }, { name: "Tipaza port", kind: "port" }],
    availableSpecies: [sp("dorade", L, 4100, 10), sp("sardine", M, 58000, 350), sp("crevette", M, 8800, 35)],
  },
  {
    id: "alger", name: "Alger", coordinates: [36.80, 3.05],
    locations: [{ name: "Sidi Fredj", kind: "port" }, { name: "Zéralda", kind: "beach" }, { name: "Port d'Alger", kind: "port" }],
    availableSpecies: [sp("dorade", M, 6000, 15), sp("sardine", H, 150000, 600), sp("crevette", M, 14000, 50), sp("bar", M, 4000, 12)],
  },
  {
    id: "boumerdes", name: "Boumerdès", coordinates: [36.80, 3.60],
    locations: [{ name: "Zemmouri", kind: "beach" }, { name: "Corso", kind: "beach" }],
    availableSpecies: [sp("dorade", M, 5000, 15), sp("sardine", H, 90000, 500), sp("crevette", M, 11000, 40)],
    restriction: { reason: "temporary closure for pollution risk (sample data)", orderedBy: "expert" },
  },
  {
    id: "tizi-ouzou", name: "Tizi Ouzou", coordinates: [36.93, 4.20],
    locations: [{ name: "Tigzirt", kind: "beach" }, { name: "Azeffoun", kind: "port" }],
    availableSpecies: [sp("dorade", M, 5600, 15), sp("sardine", M, 62000, 350), sp("bar", M, 3500, 10)],
  },
  {
    id: "bejaia", name: "Béjaïa", coordinates: [36.78, 5.08],
    locations: [{ name: "Tichy", kind: "beach" }, { name: "Boulimat", kind: "beach" }, { name: "Les Aiguades", kind: "beach" }, { name: "Port de Béjaïa", kind: "port" }, { name: "Cap Carbon", kind: "cape" }],
    availableSpecies: [sp("dorade", H, 10000, 20), sp("sardine", H, 120000, 500), sp("crevette", H, 24000, 50), sp("bar", H, 6000, 15), tuna(L, 700, 3), coral(L, 1500)],
  },
  {
    id: "jijel", name: "Jijel", coordinates: [36.85, 5.77],
    locations: [{ name: "Taza", kind: "beach" }, { name: "Port de Jijel", kind: "port" }],
    availableSpecies: [sp("dorade", H, 8500, 20), sp("sardine", M, 60000, 400), sp("crevette", M, 12000, 40), sp("bar", M, 4500, 12), tuna(L, 600, 3), coral(L, 1300)],
  },
  {
    id: "skikda", name: "Skikda", coordinates: [36.93, 6.90],
    locations: [{ name: "Stora", kind: "beach" }, { name: "Jeanne d'Arc", kind: "beach" }],
    availableSpecies: [sp("dorade", M, 5200, 15), sp("sardine", M, 60000, 400), sp("crevette", M, 10000, 40), sp("bar", M, 3900, 12), tuna(L, 550, 3), coral(L, 1100)],
  },
  {
    id: "annaba", name: "Annaba", coordinates: [36.95, 7.77],
    locations: [{ name: "Plage Chapuis", kind: "beach" }, { name: "Port d'Annaba", kind: "port" }],
    availableSpecies: [sp("dorade", L, 3500, 10), sp("sardine", L, 40000, 250), sp("crevette", M, 10000, 40), sp("bar", H, 5000, 15), tuna(M, 800, 5), coral(L, 1200)],
  },
  {
    id: "el-tarf", name: "El Tarf", coordinates: [36.88, 8.35],
    locations: [{ name: "El Kala", kind: "port" }, { name: "Cap Rosa", kind: "cape" }],
    availableSpecies: [sp("dorade", M, 4800, 12), sp("bar", M, 3600, 10), tuna(M, 900, 5), coral(M, 2000)],
  },
];
