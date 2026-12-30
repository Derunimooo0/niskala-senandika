import type { Metadata } from "next";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/400-italic.css";
import "@fontsource/caveat/400.css";
import "@fontsource/caveat/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Niskala Senandika — Finance Analyst & Illustration",
  description:
    "Portofolio scrapbook Niskala Senandika: analisis keuangan dan ilustrasi dalam satu meja kerja yang penuh kertas, tinta, dan angka.",
  openGraph: {
    title: "Niskala Senandika — Finance Analyst & Illustration",
    description: "Angka, tinta, dan kertas dalam satu meja kerja.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
