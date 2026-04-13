import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SP Compo Discovery Pilot",
  description:
    "Piloto funcional para descoberta inteligente de produtos em catalogo corporativo."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
