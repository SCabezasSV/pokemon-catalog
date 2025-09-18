import HomeClient from "../components/HomeCliente/HomeCliente";

export default async function Home({ searchParams: searchParamsPromise }) {
  try {
    const searchParams = await searchParamsPromise;
    const page = parseInt(searchParams?.page ?? "1", 10);

    const limit = 6;
    const offset = (page - 1) * limit;

    // Traer lista de Pokémon (cache 24h)
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
      { next: { revalidate: 86400 } }
    );

    if (!res.ok) throw new Error("Error al obtener Pokémon");

    const data = await res.json();

    // ⚠️ Sobrescribir el count porque la API trae 1300+ (en el return se deja la NOTA)
    const totalCount = 151; //Si quieremos probar con todos, borrar esta linea y cambiar el return
    // Traer detalles SOLO de esos Pokémon
    const promises = data.results.map(async (pokemon) => {
      const id = pokemon.url.split("/").filter(Boolean).pop();
      const res = await fetch(pokemon.url, { next: { revalidate: 86400 } });
      const details = await res.json();
      return { ...details, id };
    });

    const pokemons = await Promise.all(promises);

    // Pasamos pokemons + totalCount para la paginación
    return <HomeClient pokemons={pokemons} totalCount={totalCount} />;
    //return <HomeClient pokemons={pokemons} totalCount={data.count} />;  Este es el RETURN que extraer los 1302 pokemon y para prueba es mejor solo 151
  } catch (error) {
    return <p style={{ textAlign: "center" }}>⚠ Error al cargar Pokémon</p>;
  }
}
