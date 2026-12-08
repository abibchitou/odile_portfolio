import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { company, siteUrl } from "@/data/contact";

const title = "ODIA SERVICES PLUS | Graphisme, sérigraphie et imprimerie à Abomey-Calavi";
const description = "Création de logos, impression sur tee-shirts et objets personnalisés, supports imprimés. ODIA SERVICES PLUS à Abomey-Calavi, au Bénin.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ["graphisme à Abomey-Calavi", "sérigraphie au Bénin", "impression personnalisée à Abomey-Calavi", "création de logos au Bénin", "impression sur tee-shirts"],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: company.name, locale: "fr_BJ", type: "website" },
};

export const viewport: Viewport = { themeColor: "#35105d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
