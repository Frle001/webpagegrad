import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gradex Konstrukcije | Premium Građevinska Tvrtka",
  description:
    "Gradimo prostore koji traju generacijama. Stambeni i poslovni objekti, adaptacije i renovacije, betonski radovi, projektiranje i nadzor — ključ u ruke.",
  keywords:
    "gradnja, građevinska tvrtka, stambeni objekti, poslovni objekti, adaptacije, renovacije, betonski radovi, ključ u ruke",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="bg-zinc-950 text-white overflow-x-hidden min-h-screen">
        {children}
      </body>
    </html>
  );
}
