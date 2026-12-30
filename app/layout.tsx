import type { Metadata } from "next";
import "./globals.css";
import { I18nProvider } from "../components/I18nProvider";

export const metadata: Metadata = {
  title: "TechnologyTrade Group — Le marché numérique africain",
  description: "Entreprises, institutions et fournisseurs de solutions technologiques se retrouvent sur une seule plateforme.",
  icons: {
    icon: "/brand/Symbole_couleur.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><I18nProvider>{children}</I18nProvider></body></html>;
}