import type { Car } from "@/lib/types";

const STORAGE_KEY = "favouriteCars";

export function getFavourites(): Car[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Car[]) : [];
  } catch {
    return [];
  }
}

export function isFavourite(id: number): boolean {
  return getFavourites().some((car) => car.id === id);
}

export function toggleFavourite(car: Car): Car[] {
  const favourites = getFavourites();
  const next = isFavourite(car.id)
    ? favourites.filter((existing) => existing.id !== car.id)
    : [...favourites, car];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
