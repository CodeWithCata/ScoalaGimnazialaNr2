import "./globals.css";
import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
export const metadata: Metadata = {
  title: "Scoala 2 Cernavoda",
  description: "Oferim educatie de calitate pentru clasele 0-8 intr-un mediu prietenos si modern.",
  keywords: ["scoala", "educatie", "Cernavoda", "clase 0-8", "profesori dedicati"],
  authors: [{ name: "Catalin Mocanu" }],
  openGraph: {
    title: "Scoala 2 Cernavoda",
    description: "Oferim educatie de calitate pentru clasele 0-8 intr-un mediu prietenos si modern.",
    url: "https://scoala2cernavoda.ro",
    siteName: "Scoala 2 Cernavoda",
    locale: "ro_RO",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: "https://scoala2cernavoda.ro",
  },
};

export default function RootLayout({
  children, 
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
    <link rel="icon" type="image/png" href="/logoScoala2.png" />

      </head>
      <body>
        <Navbar />
        <main className="overflow-x-hidden">{children}</main>
        <Footer />
        </body>
    </html>
  );
}
