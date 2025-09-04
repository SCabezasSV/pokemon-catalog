import { useState } from "react";
import Header from "./components/Header/Header";
import Buscador from "./components/Buscador/Buscador";
import PokemonList from "./components/PokemonList/PokemonList";
import PokemonDetail from "./components/DetallesPokemon/DetallePokemon";

function App() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  return (
    <div>
      <Header title="Pokédex React" />

      {!loading && <Buscador value={search} onChange={setSearch} />}

      {selectedPokemon ? (
        <PokemonDetail
          pokemon={selectedPokemon}
          onBack={() => setSelectedPokemon(null)}
        />
      ) : (
        <PokemonList
          search={search}
          loading={loading}
          setLoading={setLoading}
          onSelectPokemon={setSelectedPokemon}
        />
      )}
    </div>
  );
}

export default App;
