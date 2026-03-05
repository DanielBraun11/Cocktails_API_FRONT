"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
  const router = useRouter();
  const [name, setName] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = name.trim();
    if (!q) return;

    router.push(`/patata?name=${encodeURIComponent(q)}`);
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <input
        className="input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nombre del cocktail"
      />
      <button className="button" type="submit">
        Buscar
      </button>
    </form>
  );
}