import "./DetallePokemon.css";

export default function PokemonDetail({ pokemon, onBack }) {
  return (
    <div className="pokemon-detail">
      <button className="back-btn" onClick={onBack}>⬅ Volver</button>
      <h1>{pokemon.name}</h1>
      <img
        src={pokemon.sprites.other["official-artwork"].front_default}
        alt={pokemon.name}
        className="detail-img"
      />
      
      <div className="detail-info">
        <p><strong>ID:</strong> {pokemon.id}</p>
        <p><strong>Peso:</strong> {pokemon.weight}</p>
        <p><strong>Altura:</strong> {pokemon.height}</p>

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

