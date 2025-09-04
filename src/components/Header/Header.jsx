import "./Header.css";
import imagenLogo from '../../assets/logoPKM.png'

export default function Header({ title }) {
  return (
    <header className="header">
      <img src={imagenLogo} alt="Logo Pokémon" className="header-logo" />
      <h1 className="header-title">{title}</h1>
    </header>
  );
}

