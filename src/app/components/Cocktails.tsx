import type { Cocktail } from "@/types";
import CocktailCard from "./CocktailCard";

export default function Cocktails({ items }: { items: Cocktail[] }) {
  return (
    <div style={styles.grid}>
      {items.map((c) => (
        <CocktailCard key={c.idDrink} cocktail={c} />
      ))}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 14,
    width: "100%",
  },
};