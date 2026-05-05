import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <nav style={{ padding: "10px", borderBottom: "1px solid #ccc", marginBottom: "20px" }}>
          <Link href="/" style={{ marginRight: "15px" }}>Home</Link>
          <Link href="/usuarios" style={{ marginRight: "15px" }}>Usuários</Link>
          <Link href="/sobre">Sobre</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
