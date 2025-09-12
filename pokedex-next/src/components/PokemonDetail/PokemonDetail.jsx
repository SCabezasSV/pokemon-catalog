"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import "./PokemonDetail.css";

export default function PokemonDetail({ pokemon }) {
  const router = useRouter();
  
  return (
    <div className="pokemon-detail">
      <div className="back-container">
        <button onClick={() => router.back()} className="back-btn">
          ⬅ Volver
        </button>
      </div>

      <h1>{pokemon.name}</h1>

      <div className="detail-image">
        <Image
          src={pokemon.sprites.other["official-artwork"].front_default || "/placeholder.png"}
          alt={pokemon.name}
          width={250}
          height={250}
          className="detail-img"
          priority
        />
      </div>


      <div className="detail-info">

        <div className="detalles-info">
          <p><strong>ID:</strong> {pokemon.id}</p>
          <p><strong>Peso:</strong> {pokemon.weight}</p>
          <p><strong>Altura:</strong> {pokemon.height}</p>
        </div>

        <div className="pokemon-types">
          {pokemon.types.map((t) => (
            <span key={t.type.name} className={`type ${t.type.name}`}>
              {t.type.name}
            </span>
          ))}
        </div>

        <div className="abilities">
          <h3>Habilidades:</h3>
          <ul>
            {pokemon.abilities.map((a) => (
              <li key={a.ability.name}>{a.ability.name}</li>
            ))}
          </ul>
        </div>

        <div className="stats">
          <h3>Stats:</h3>
          <ul>
            {pokemon.stats.map((s) => (
              <li key={s.stat.name}>
                {s.stat.name}: {s.base_stat}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
