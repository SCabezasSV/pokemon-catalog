"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "./PokemonCard.css";

export default function PokemonCard({ pokemon }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setIsFavorite(storedFavorites.includes(pokemon.name));
  }, [pokemon.name]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");

    let updatedFavorites;
    if (storedFavorites.includes(pokemon.name)) {
      updatedFavorites = storedFavorites.filter((fav) => fav !== pokemon.name);
    } else {
      updatedFavorites = [...storedFavorites, pokemon.name];
    }

    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    setIsFavorite(!isFavorite);
  };

  return (
    <Link href={`/pokemon/${pokemon.name}`} className="pokemon-card">
      <h2>
        {pokemon.name}
        <button
          onClick={toggleFavorite}
          className={`fav-btn ${isFavorite ? "active" : ""}`}
          aria-label="Marcar como favorito"
        >
          ★
        </button>
      </h2>
      <Image
        src={pokemon.sprites.front_default || "/placeholder.png"}
        alt={pokemon.name}
        width={200}
        height={200}
        className="pokemon-img"
        priority
      />
      <p><strong>Peso:</strong> {pokemon.weight}</p>
      <p><strong>Altura:</strong> {pokemon.height}</p>
      <div className="pokemon-types">
        {pokemon.types.map((t) => (
          <span key={t.type.name} className={`type ${t.type.name}`}>
            {t.type.name}
          </span>
        ))}
      </div>
    </Link>
  );
}
