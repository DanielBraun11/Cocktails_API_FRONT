"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Cocktail } from "@/types";
import { searchCocktailsByName } from "@/lib/api/cocktail";

export default function PatataPage() {
  const searchParams = useSearchParams();
  const name = (searchParams.get("name") ?? "").trim();

  const [loading, setLoading] = useState(false);
  const [drinks, setDrinks] = useState<Cocktail[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let cancel = false;

    async function run() {
      setError("");
      setDrinks([]);

      if (!name) return;

      try {
        setLoading(true);
        const result = await searchCocktailsByName(name);
        if (!cancel) setDrinks(result);
      } catch {
        if (!cancel) setError("Error cargando cocktails.");
      } finally {
        if (!cancel) setLoading(false);
      }
    }

    run();
    return () => {
      cancel = true;
    };
  }, [name]);

  return (
    <main className="main">
      <Link href="/" className="button">
        Volver
      </Link>

      <h2 className="title" style={{ marginTop: 12 }}>
        Resultados
      </h2>

      <p className="text">
        Búsqueda: <b>{name || "-"}</b>
      </p>

      {!name ? (
        <p className="text">No has buscado nada.</p>
      ) : loading ? (
        <p className="text">Cargando...</p>
      ) : error ? (
        <p className="text">{error}</p>
      ) : drinks.length === 0 ? (
        <p className="text">No se encontraron cocktails.</p>
      ) : (
        <div className="grid">
          {drinks.map((d) => (
            <Link key={d.idDrink} href={`/patata/${d.idDrink}`} className="item">
              <img src={d.strDrinkThumb} alt={d.strDrink} />
              <p style={{ marginTop: 6 }}>{d.strDrink}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}