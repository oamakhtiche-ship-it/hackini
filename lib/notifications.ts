/* Stockage local des avis (localStorage). À remplacer par une API quand tu auras un backend. */

export type Category = "restriction" | "closure" | "schedule" | "alert" | "advice";

export type Notice = {
  id: string;
  title: string;
  message: string;
  category: Category;
  zone: string;
  maxQuantityKg: number | null; // seuil de quantité (kg / bateau / jour)
  createdAt: string; // ISO
  author: string; // nom de l'expert
};

const KEY = "elBahri:notices";
const readKey = (user: string) => `elBahri:read:${user.toLowerCase()}`;

const SEED: Notice[] = [
  {
    id: "seed-1",
    title: "Sardine limits in the Bay of Algiers",
    message: "Fishing remains permitted up to 25 kg per vessel per day. Effective 11–17 May 2026.",
    category: "restriction",
    zone: "Algiers",
    maxQuantityKg: 25,
    createdAt: "2026-05-11T08:00:00.000Z",
    author: "Marine expert",
  },
  {
    id: "seed-2",
    title: "Annaba closure notice",
    message: "European hake fishing in Annaba Bay is closed 11–31 May 2026.",
    category: "schedule",
    zone: "Annaba",
    maxQuantityKg: null,
    createdAt: "2026-05-08T08:00:00.000Z",
    author: "Marine expert",
  },
  {
    id: "seed-3",
    title: "Skikda zone closed",
    message: "All fishing is prohibited in the Skikda protected zone until further notice.",
    category: "closure",
    zone: "Skikda",
    maxQuantityKg: null,
    createdAt: "2026-05-05T08:00:00.000Z",
    author: "Marine expert",
  },
];

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function getNotices(): Notice[] {
  let list = read<Notice[] | null>(KEY, null);
  if (!list) {
    list = SEED;
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* ignore */ }
  }
  return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addNotice(n: Omit<Notice, "id" | "createdAt">): Notice {
  const notice: Notice = { ...n, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  const list = [notice, ...getNotices()];
  localStorage.setItem(KEY, JSON.stringify(list));
  return notice;
}

export function deleteNotice(id: string) {
  const list = getNotices().filter((n) => n.id !== id);
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function getReadIds(user: string): string[] {
  return read<string[]>(readKey(user), []);
}

export function markRead(user: string, id: string): string[] {
  const ids = Array.from(new Set([...getReadIds(user), id]));
  localStorage.setItem(readKey(user), JSON.stringify(ids));
  return ids;
}

export function markAllRead(user: string, all: Notice[]): string[] {
  const ids = all.map((n) => n.id);
  localStorage.setItem(readKey(user), JSON.stringify(ids));
  return ids;
}