import "./Buscador.css";

export default function Buscador({ value, onChange }) {
  return (
    <div className="buscador">
      <label htmlFor="search">Buscar Pokémon:</label>
      <input
        id="search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ej: Pikachu..."
      />
    </div>
  );
}

