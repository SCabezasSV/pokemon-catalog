"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PokemonList from "../PokemonList/PokemonList";
import Buscador from "../Buscador/Buscador";

export default function HomeClient({ pokemons, totalCount }) {
  const [search, setSearch] = useState("");
  const [allPokemons, setAllPokemons] = useState(pokemons); // arranca con los 6
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPage = parseInt(searchParams.get("page") || "1", 10);
  const pokemonsPerPage = 6;
  const totalPages = Math.ceil(totalCount / pokemonsPerPage);

  const handleSearch = (value) => {
    setSearch(value);
    router.push("?page=1");
  };

  // Precargar en lotes de 50 para el buscador
  useEffect(() => {
    async function fetchBatch(offset) {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=50&offset=${offset}`
      );
      const data = await res.json();

      const detailsPromises = data.results.map(async (pokemon) => {
        const id = pokemon.url.split("/").filter(Boolean).pop();
        const res = await fetch(pokemon.url);
        const details = await res.json();
        return { ...details, id };
      });

      const newPokemons = await Promise.all(detailsPromises);

      setAllPokemons((prev) => {
        const ids = new Set(prev.map((p) => p.id));
        const unique = newPokemons.filter((p) => !ids.has(p.id));
        const merged = [...prev, ...unique];

        // Ordenamos por ID (asegura que siempre mantenga el mismo orden)
        return merged.sort((a, b) => a.id - b.id);
      });

    }

    let offset = 0;
    while (offset < totalCount) {
      fetchBatch(offset);
      offset += 50;
    }
  }, []);

  return (
    <main>
      <Buscador value={search} onChange={handleSearch} />
      <PokemonList
        pokemons={allPokemons}
        search={search}
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </main>
  );
}
