"use client";

import { useSearchParams, useRouter, notFound } from "next/navigation";
import { useTransition } from "react";
import PokemonCard from "../PokemonCard/PokemonCard";
import Loanding from "../Loanding/Loanding";
import "./PokemonList.css";

export default function PokemonList({ pokemons, search }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  const filteredPokemons = pokemons.filter((p) =>
    p?.name?.toLowerCase().includes((search || "").toLowerCase())
  );

  const pokemonsPerPage = 6;
  const start = (currentPage - 1) * pokemonsPerPage;
  const paginatedPokemons = filteredPokemons.slice(start, start + pokemonsPerPage);
  const totalPages = Math.ceil(filteredPokemons.length / pokemonsPerPage);

  if (currentPage < 1 || currentPage > totalPages) {
    notFound();
  }

  const changePage = (page) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page);

    startTransition(() => {
      router.push(`?${params.toString()}`);
    });
  };

  if (isPending) {
    return <Loanding />;
  }

  return (
    <div>
      <div className="pokemon-grid">
        {paginatedPokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      {filteredPokemons.length > pokemonsPerPage && (
        <div className="pagination">
          <button
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage <= 1}
          >
            ◀ Anterior
          </button>
          <span>
            Página {currentPage} de {totalPages}
          </span>
          <button
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage >= totalPages}
          >
            Siguiente ▶
          </button>
        </div>
      )}
    </div>
  );
}
