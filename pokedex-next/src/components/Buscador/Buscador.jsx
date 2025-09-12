"use client";
import "./Buscador.css";
import { useRouter } from "next/navigation";

export default function Buscador({ value, onChange }) {
    const router = useRouter();
    
    return (
        <div className="buscador">
            <label htmlFor="search">Buscar Pokémon:</label>
            <input
                id="search"
                type="text"
                placeholder="Ej: Pikachu..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                maxLength={20}
                className="buscador-input"
            />
            <button className="fav-btn-nav" onClick={() => router.push("/favoritos")}>Favoritos</button>
        </div>
    );
}
