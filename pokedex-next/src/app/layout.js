import "./globals.css";
import Header from "../components/Header/Header";

export const metadata = {
  title: "Pokédex",
  description: "Pokédex con Next.js 13",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Header titulo="Pokedex Next.js" />
        <main>{children}</main>
      </body>
    </html>
  );
}
