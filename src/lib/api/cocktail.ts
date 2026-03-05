import type { Cocktail, CocktailLookupResponse, CocktailSearchResponse } from "@/types";

const BASE_URL = "https://www.thecocktaildb.com/api/json/v1/1";

export async function searchCocktailsByName(name: string): Promise<Cocktail[]> {
  const trimmed = name.trim();
  if (!trimmed) return [];

  const url = `${BASE_URL}/search.php?s=${encodeURIComponent(trimmed)}`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];

    const data = (await res.json()) as CocktailSearchResponse;
    return data.drinks ?? [];
  } catch {
    return [];
  }
}

export async function getCocktailById(id: string): Promise<Cocktail | null> {
  const trimmed = id.trim();
  if (!trimmed) return null;

  const url = `${BASE_URL}/lookup.php?i=${encodeURIComponent(trimmed)}`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;

    const data = (await res.json()) as CocktailLookupResponse;
    const drinks = data.drinks ?? [];
    return drinks.length ? drinks[0] : null;
  } catch {
    return null;
  }
}