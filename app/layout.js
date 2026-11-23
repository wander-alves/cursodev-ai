import "./globals.css";

export const metadata = {
  title: "CursoDev AI",
  description: "Uma réplica do TabNews construída com agentes de IA.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
