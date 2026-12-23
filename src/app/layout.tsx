import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Visitas } from "@/components/site/Visitas";
import { SITE_URL } from "@/config/store";
import { pages, themeColor } from "@/config/seo";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

// Padrão do site: título e descrição de reserva. O Open Graph e o Twitter card de cada página vêm de src/config/seo.ts.
export const metadata: Metadata = {
  title: pages.home.title,
  description: pages.home.description,
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

/** theme-color: cor da barra do navegador no celular. */
export const viewport: Viewport = { themeColor };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={inter.variable}>
      <body suppressHydrationWarning className="min-h-screen antialiased">
        {children}
        <Visitas />
      </body>
    </html>
  );
}
