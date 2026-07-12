import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nadir.archi"),
  title: "Nadir — Архитектура / Объекты / Атмосфера",
  description: "Nadir — независимое архитектурное бюро, создающее пространства на пересечении ландшафта, материала и света.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Nadir — Архитектура / Объекты / Атмосфера",
    description: "Пространства, сформированные ландшафтом, материалом и светом.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Архитектурное бюро Nadir" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru" data-theme="dark"><body>{children}</body></html>;
}
