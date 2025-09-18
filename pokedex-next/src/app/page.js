import HomeClient from "../components/HomeCliente/HomeCliente";
import { notFound } from "next/navigation";

export default async function Home({ searchParams: searchParamsPromise }) {
  const searchParams = await searchParamsPromise;
  const page = parseInt(searchParams?.page ?? "1", 10);

  const limit = 6; // 6 por página
  const offset = (page - 1) * limit;
  // ⚠️ Sobrescribir el count porque la API trae 1300+ (en el return se deja la NOTA)
  const totalCount = 151; //Si quieremos probar con todos, borrar esta linea y cambiar el return
  const totalPages = Math.ceil(totalCount / limit);

  // 🚨 Validación de página inválida
  if (page < 1 || page > totalPages) {
    notFound(); // redirige a tu not-found.js
  }

  // ⚡ Pedimos solo los Pokémon de la página actual
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
    { next: { revalidate: 86400 } }
  );

  if (!res.ok) throw new Error("Error al obtener Pokémon");

  const data = await res.json();

  // Solo procesamos los resultados de esta página
  const promises = data.results.map(async (pokemon) => {
    const id = pokemon.url.split("/").filter(Boolean).pop();
    const res = await fetch(pokemon.url, { next: { revalidate: 86400 } });
    const details = await res.json();
    return { ...details, id };
  });

  const pokemons = await Promise.all(promises);

  return <HomeClient pokemons={pokemons} totalCount={totalCount} />;
  //return <HomeClient pokemons={pokemons} totalCount={data.count} />;
}
