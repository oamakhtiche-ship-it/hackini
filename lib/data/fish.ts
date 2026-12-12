import type { Fish } from "../types";

// SAMPLE DATA: invented for the demo. Replace with official figures
// (scientific surveys, Ministry regulations) or load them from the FastAPI backend.
export const FISH: Fish[] = [
  {
    id: "sardine", name: "Les Sardines", scientificName: "Sardina pilchardus",
    image: "/fish/european-sardine.png", imageTint: "#bcdcec",
    reproductionPeriod: [11, 2], fishingSeason: [3, 10], minimumPopulation: 50000,
  },
  {
    id: "dorade", name: "Dorade", scientificName: "Sparus aurata",
    image: "/fish/gilthead-seabream.png", imageTint: "#cfe3ee",
    reproductionPeriod: [1, 3], fishingSeason: [4, 12], minimumPopulation: 4000,
  },
  {
    id: "crevette", name: "Crevette", scientificName: "Parapenaeus longirostris",
    image: "/fish/ocean-boat.png", imageTint: "#ffffff",
    reproductionPeriod: [6, 8], fishingSeason: [9, 5], minimumPopulation: 8000,
  },
  {
    id: "bar", name: "Loup de mer", scientificName: "Dicentrarchus labrax",
    image: "/fish/european-seabass.png", imageTint: "#cfe3ee",
    reproductionPeriod: [12, 3], fishingSeason: [4, 11], minimumPopulation: 3000,
  },
  {
    id: "thon-rouge", name: "Thon rouge", scientificName: "Thunnus thynnus",
    image: "/fish/atlantic-bluefin-tuna.png", imageTint: "#bcd3e6",
    reproductionPeriod: [5, 7], fishingSeason: [6, 7], minimumPopulation: 500,
  },
  {
    id: "corail-rouge", name: "Corail rouge", scientificName: "Corallium rubrum",
    image: "/fish/ocean-boat.png", imageTint: "#ffffff",
    reproductionPeriod: [6, 8], fishingSeason: null, minimumPopulation: 1000,
  },
];
