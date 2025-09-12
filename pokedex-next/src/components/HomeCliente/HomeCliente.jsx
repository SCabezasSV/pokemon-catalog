"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PokemonList from "../PokemonList/PokemonList";
import Buscador from "../Buscador/Buscador";

export default function HomeClient({ pokemons }) {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (value) => {
    setSearch(value);
    router.push("?page=1");
  };

  return (
    <main>
      <Buscador value={search} onChange={handleSearch} />
      <PokemonList pokemons={pokemons} search={search} />
    </main>
  );
}
