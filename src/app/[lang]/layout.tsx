import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { ScriptTema } from "@/components/script-tema";
import { esIdioma, idiomas } from "@/i18n/config";
import { obtenerDiccionario } from "@/i18n/diccionarios";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateStaticParams() {
  return idiomas.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!esIdioma(lang)) return {};
  const t = obtenerDiccionario(lang);
  return {
    title: t.meta.titulo,
    description: t.meta.descripcion,
    alternates: {
      languages: Object.fromEntries(idiomas.map((i) => [i, `/${i}`])),
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();

  return (
    <html
      lang={lang}
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <ScriptTema />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
