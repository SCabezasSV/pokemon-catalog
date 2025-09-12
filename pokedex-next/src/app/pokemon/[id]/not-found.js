"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import pokebolaLoanding from "../../../assets/poke.gif";
import "./NotFound.css";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="notfound-container">
      <h1 className="notfound-title">❌ Pokémon no encontrado</h1>

      <div className="notfound-img">
        <Image
          src={pokebolaLoanding}
          alt="Pokébola Loading"
        />
      </div>

      <p className="notfound-text">
        El Pokémon que buscaste no existe en la Pokédex.  
      </p>

      <button className="back-btn" onClick={() => router.back()}>
        ⬅ Volver a la lista
      </button>
    </div>
  );
}
