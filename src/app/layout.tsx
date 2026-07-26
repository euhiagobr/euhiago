
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google';
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hiago | Ativista e Desenvolvedor",
  description: "Conheça meus contatos, redes sociais e projetos.",
  keywords: ["Hiago", "Desenvolvedor", "Ativista", "ONG Desafios", "Tech", "Social"],
  authors: [{ name: "Hiago" }],
  openGraph: {
    title: "Hiago | Ativista e Desenvolvedor",
    description: "Conheça meus contatos, redes sociais e projetos.",
    url: "https://hhiago.com.br",
    siteName: "Hiago",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://firebasestorage.googleapis.com/v0/b/hhiagocombr.firebasestorage.app/o/hiago%2Fbr.jpg?alt=media&token=d551d0e3-741c-42df-9a46-18e5528cc46b",
        width: 800,
        height: 800,
        alt: "Hiago",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiago | Ativista e Desenvolvedor",
    description: "Conheça meus contatos, redes sociais e projetos.",
    images: ["https://firebasestorage.googleapis.com/v0/b/hhiagocombr.firebasestorage.app/o/hiago%2Fbr.jpg?alt=media&token=d551d0e3-741c-42df-9a46-18e5528cc46b"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
        <GoogleAnalytics gaId="G-530888440" />
      </body>
    </html>
  );
}
