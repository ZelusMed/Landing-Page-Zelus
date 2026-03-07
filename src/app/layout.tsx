import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Zelus | O Copiloto da Jornada do Paciente",
  description: "Seu novo secretário no WhatsApp com Inteligência Artificial. Agenda, remarca, cancela, envia lembretes e responde pacientes 24h por dia.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "64x64" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${manrope.variable} font-sans antialiased text-foreground bg-background selection:bg-primary/20 selection:text-primary`}>
        {children}
      </body>
    </html>
  );
}
