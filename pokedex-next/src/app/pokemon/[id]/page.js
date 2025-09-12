import { notFound } from "next/navigation";
import PokemonDetail from "../../../components/PokemonDetail/PokemonDetail";

export default async function PokemonPage({ params }) {
  const { id } = await params; 

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) {
      notFound();
    }

    const pokemon = await res.json();

    return <PokemonDetail pokemon={pokemon} />;
  } catch (error) {
      notFound()
  }
}
