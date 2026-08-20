import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://meupxan.github.io"),
  title: "Мейірхан · Бизнес-аналитик",
  description:
    "История Мейірхана, бизнес-аналитика MacDent и кандидата на обучение TechOrda.",
  openGraph: {
    title: "Мейірхан · Бизнес-аналитик",
    description:
      "Путь в бизнес-анализ, мотивация и цель обучения по программе TechOrda.",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Мейірхан — бизнес-аналитик, TechOrda 2026",
      },
    ],
    type: "website",
    locale: "ru_KZ",
  },
  twitter: {
    card: "summary_large_image",
    title: "Мейірхан · Бизнес-аналитик",
    description:
      "Путь в бизнес-анализ, мотивация и цель обучения по программе TechOrda.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
