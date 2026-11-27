import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const TITLE = "Chat'bruit — Monsieur N'importequoi";
const DESCRIPTION =
  "Le chatbot qui pense de travers : posez vos questions à Monsieur N'importequoi, philosophe du dimanche aux réponses parfaitement inutiles.";

/**
 * URL publique du site, pour que les liens de partage pointent vers la bonne
 * image d'aperçu. `SITE_URL` si défini, sinon l'URL de production fournie
 * automatiquement par Vercel, sinon le serveur local.
 */
function siteUrl(): URL {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: TITLE,
  description: DESCRIPTION,
  // L'image d'aperçu vient de app/opengraph-image.tsx, l'icône de app/icon.svg.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
