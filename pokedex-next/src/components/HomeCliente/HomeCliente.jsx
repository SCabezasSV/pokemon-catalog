"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PokemonList from "../PokemonList/PokemonList";
import Buscador from "../Buscador/Buscador";

export default function HomeClient({ pokemons, totalCount }) {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSearch = (value) => {
    setSearch(value);
    router.push("?page=1"); // reinicia a la página 1 al buscar
  };

  // Página actual
  const currentPage = parseInt(searchParams.get("page") || "1", 10);
  const pokemonsPerPage = 6;
  const totalPages = Math.ceil(totalCount / pokemonsPerPage);

  return (
    <main>
      <Buscador value={search} onChange={handleSearch} />
      <PokemonList
        pokemons={pokemons}
        search={search}
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </main>
  );
}
