import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sali Studios — сайты для бизнеса",
  description:
    "Создаём современные сайты для бизнеса в Кыргызстане: понятная структура, мобильная версия и заявки прямо в WhatsApp.",
  openGraph: {
    title: "Sali Studios — сайты для бизнеса",
    description:
      "Современные сайты для бизнеса в Кыргызстане: дизайн, мобильная версия и заявки прямо в WhatsApp.",
    type: "website",
    locale: "ru_RU",
    siteName: "Sali Studios",
  },
  twitter: {
    card: "summary",
    title: "Sali Studios — сайты для бизнеса",
    description: "Сайты, которые приводят клиентов.",
  },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
