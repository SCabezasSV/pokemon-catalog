"use client";

import Image from "next/image";
import "./Header.css";
import logo from "../../assets/logoPKM.png";
import { useRouter } from "next/navigation";

export default function Header({ titulo }) {
  const router = useRouter();

  return (
    <header className="header">
      <Image src={logo} alt="Pokédex" height={60} className="header-logo" onClick={()=>router.push("http://localhost:3000/?page=1")}/>
      <h1 className="header-title">{titulo}</h1>
    </header>
  );
}

