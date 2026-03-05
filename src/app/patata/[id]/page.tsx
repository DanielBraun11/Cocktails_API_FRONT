import Link from "next/link";
import { getCocktailById } from "@/lib/api/cocktail";

export default async function CocktailDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const drink = await getCocktailById(id);

  return (
    <main className="main">
      <Link href="/patata" className="button">
        Volver
      </Link>

      {!drink ? (
        <>
          <h1 className="title" style={{ marginTop: 12 }}>
            No encontrado
          </h1>
          <p className="text">No existe un cocktail con ese ID.</p>
        </>
      ) : (
        <>
          <h1 className="title" style={{ marginTop: 12 }}>
            {drink.strDrink}
          </h1>

          <div style={{ maxWidth: 350, marginTop: 10 }}>
            <img src={drink.strDrinkThumb} alt={drink.strDrink} />
          </div>

          <p className="text" style={{ marginTop: 12 }}>
            <b>ID:</b> {drink.idDrink}
          </p>
          <p className="text">
            <b>Categoría:</b> {drink.strCategory ?? "-"}
          </p>
          <p className="text">
            <b>Alcohol:</b> {drink.strAlcoholic ?? "-"}
          </p>
          <p className="text">
            <b>Vaso:</b> {drink.strGlass ?? "-"}
          </p>
          <p className="text" style={{ marginTop: 12 }}>
            <b>Instrucciones:</b> {drink.strInstructions ?? "-"}
          </p>
        </>
      )}
    </main>
  );
}