"use client";

import Image from "next/image";
import pokebolaLoanding from "../assets/poke.gif";
import "./NotFound.css";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="notfound-container">
      <h1 className="notfound-title">❌ Ups!, al parecer tenemos un error</h1>

      <div className="notfound-img">
        <Image
          src={pokebolaLoanding}
          alt="Pokébola Loading"
        />
      </div>

      <p className="notfound-text">
        Y si mejor regresamos a la lista de Pokémons? <br/>y buscamos otro  
      </p>

      <button className="back-btn" onClick={() => router.back()}>
        ⬅ Volver a la lista
      </button>
    </div>
  );
}
