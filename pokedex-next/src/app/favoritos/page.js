"use client";

import { useEffect, useState } from "react";
import PokemonCard from "../../components/PokemonCard/PokemonCard";
import { useRouter } from "next/navigation";
import "./favoritos.css"

export default function FavoritosPage() {
  const [favorites, setFavorites] = useState([]);
  const [pokemons, setPokemons] = useState([]);
  const router = useRouter();


  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(storedFavorites);

    async function fetchFavorites() {
      const promises = storedFavorites.map(async (name) => {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        return await res.json();
      });
      const results = await Promise.all(promises);
      setPokemons(results);
    }

    if (storedFavorites.length > 0) {
      fetchFavorites();
    }
  }, []);

  if (favorites.length === 0) {
    return <p style={{ textAlign: "center", marginTop: "2rem" }}>⭐ No tienes favoritos todavía</p>;
  }

  return (
    <main>
      <h1 style={{ textAlign: "center", margin: "1rem 0" }}>⭐ Tus Pokémon Favoritos</h1>
      <div className="btn-container">
        <button className="fav-btn-nav" onClick={() => router.back()}>volver</button>
      </div>
      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </main>
  );
}
