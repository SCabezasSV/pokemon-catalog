import HomeClient from "../components/HomeCliente/HomeCliente";
// Este componente corre en el servidor
export default async function Home() {
  try {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
    if (!res.ok) throw new Error("Error al obtener Pokémon");

    const data = await res.json();

    const promises = data.results.map(async (pokemon) => {
      const id = pokemon.url.split("/").filter(Boolean).pop(); 
      const res = await fetch(pokemon.url);
      const details = await res.json();
      return { ...details, id }; 
    });

    const pokemons = await Promise.all(promises);

    // Pasamos los datos al componente cliente
    return <HomeClient pokemons={pokemons} />;
  } catch (error) {
    return <p style={{ textAlign: "center" }}>⚠ Error al cargar Pokémon</p>;
  }
}
