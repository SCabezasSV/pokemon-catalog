import { useEffect, useState } from "react";
import PokemonCard from "../PokemonCard/PokemonCard";
import Loanding from "../Loanding/Loanding";
import "./PokemonList.css";

export default function PokemonList({ search, loading, setLoading, onSelectPokemon }) {
  const [allPokemons, setAllPokemons] = useState([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    async function fetchPokemons() {
      setLoading(true);
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
        const data = await res.json();

        const promises = data.results.map(async (pokemon) => {
          const res = await fetch(pokemon.url);
          return await res.json();
        });

        const results = await Promise.all(promises);
        setAllPokemons(results);
      } catch (error) {
        console.error("Error al obtener Pokémon:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPokemons();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return (
      <Loanding />
    );
  }

  const filteredPokemons = allPokemons.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Paginación
  const pokemonsPerPage = 6;
  const start = page * pokemonsPerPage;
  const paginatedPokemons = filteredPokemons.slice(start, start + pokemonsPerPage);

  return (
    <div>
      <div className="pokemon-grid">
        {paginatedPokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} onSelectPokemon={onSelectPokemon} />
        ))}
      </div>

      {filteredPokemons.length > pokemonsPerPage && (
        <div className="pagination">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
            disabled={page === 0}
          >
            ◀ Anterior
          </button>
          <span>
            Página {page + 1} de {Math.ceil(filteredPokemons.length / pokemonsPerPage)}
          </span>
          <button
            onClick={() =>
              setPage((prev) =>
                prev + 1 < Math.ceil(filteredPokemons.length / pokemonsPerPage)
                  ? prev + 1
                  : prev
              )
            }
            disabled={start + pokemonsPerPage >= filteredPokemons.length}
          >
            Siguiente ▶
          </button>
        </div>
      )}
    </div>
  );
}
