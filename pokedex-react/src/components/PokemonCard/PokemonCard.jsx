import "./PokemonCard.css";

export default function PokemonCard({ pokemon,
  onSelectPokemon }) {
  return (
    <div className="pokemon-card" onClick={() => onSelectPokemon(pokemon)}>
      <h2>{pokemon.name}</h2>
      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        className="pokemon-img"
      />
      <p>Peso: {pokemon.weight}</p>
      <p>Altura: {pokemon.height}</p>
      <div className="pokemon-types">
        <span className={`type ${pokemon.types[0].type.name}`}>
          Tipo: {pokemon.types[0].type.name}
        </span>
      </div>
    </div>
  );
}
