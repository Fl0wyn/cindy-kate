import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cindy Kate - Créatrice de lumière",
  description: "Expérimente l'authenticité & choisis ta souveraineté ! Un espace sacré, intime et sincère pour des rencontres profondes avec soi-même.",
  keywords: ["créatrice de lumière", "soin énergétique", "musique thérapeutique", "scrapbooking", "bien-être", "transformation"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
