import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Platafina", template: "%s | Platafina" },
  description: "Joyas de plata 925 artesanales en Chile. Envíos a todo el país.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://platafina.vercel.app"),
  openGraph: {
    title: "Platafina",
    description: "Joyas de plata 925 artesanales en Chile.",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
