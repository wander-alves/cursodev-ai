import "./globals.css";

export const metadata = {
  title: "CursoDev AI",
  description: "Uma réplica do TabNews construída com agentes de IA.",
};

// Pinta o fundo escuro antes do CSS carregar, evitando o flash branco.
export const viewport = {
  colorScheme: "dark",
  themeColor: "#121212",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
