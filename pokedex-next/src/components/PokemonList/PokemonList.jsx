"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import PokemonCard from "../PokemonCard/PokemonCard";
import Loanding from "../Loanding/Loanding";
import "./PokemonList.css";

export default function PokemonList({ pokemons, search, currentPage, totalPages }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const filteredPokemons = pokemons.filter((p) =>
    p?.name?.toLowerCase().includes((search || "").toLowerCase())
  );

  const changePage = (page) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page);

    startTransition(() => {
      router.push(`?${params.toString()}`);
    });
  };

  if (isPending) return <Loanding />;

  return (
    <div>
      <div className="pokemon-grid">
        {filteredPokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => changePage(currentPage - 1)} disabled={currentPage <= 1}>
            ◀ Anterior
          </button>
          <span>
            Página {currentPage} de {totalPages}
          </span>
          <button onClick={() => changePage(currentPage + 1)} disabled={currentPage >= totalPages}>
            Siguiente ▶
          </button>
        </div>
      )}
    </div>
  );
}
