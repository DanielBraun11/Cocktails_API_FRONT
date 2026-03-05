import SearchBar from "./components/SearchBar";

export default function HomePage() {
  return (
    <main className="main">
      <h1 className="title">Buscador de Cocktails</h1>
      <p className="text">Escribe un nombre y pulsa buscar.</p>
      <SearchBar />
    </main>
  );
}