import Link from "next/link";
import Image from "next/image";
import type { Cocktail } from "@/types";

export default function CocktailCard({ cocktail }: { cocktail: Cocktail }) {
  return (
    <Link href={`/patata/${cocktail.idDrink}`} style={styles.card}>
      <div style={styles.thumb}>
        <Image
          src={cocktail.strDrinkThumb}
          alt={cocktail.strDrink}
          fill
          sizes="(max-width: 768px) 100vw, 260px"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div style={styles.info}>
        <div style={styles.title}>{cocktail.strDrink}</div>
        <div style={styles.meta}>
          {cocktail.strAlcoholic ?? "—"} · {cocktail.strCategory ?? "—"}
        </div>
      </div>
    </Link>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    display: "grid",
    gridTemplateRows: "160px auto",
    borderRadius: 16,
    overflow: "hidden",
    border: "1px solid rgba(0,0,0,.10)",
    textDecoration: "none",
    color: "inherit",
  },
  thumb: {
    position: "relative",
    width: "100%",
    height: 160,
    background: "rgba(0,0,0,.05)",
  },
  info: {
    padding: 12,
    display: "grid",
    gap: 6,
  },
  title: {
    fontWeight: 700,
    lineHeight: 1.2,
  },
  meta: {
    fontSize: 12,
    opacity: 0.75,
  },
};