import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin", "cyrillic"], // Добавлена поддержка кириллицы
  display: "swap", // Оптимизация загрузки шрифтов
  variable: "--font-inter", // CSS переменная для кастомного использования
});

export const metadata: Metadata = {
  title: {
    default: "Brew Haven - Artisan Coffee", // Дефолтный заголовок
    template: "%s | Brew Haven", // Шаблон для дочерних страниц
  },
  description: "Лучший кофе в городе с ручной обработкой и отборными сортами зерен",
  keywords: ["кофе", "кофейня", "артизанальный кофе", "свежая обжарка"], // Ключевые слова для SEO
  authors: [{ name: "Brew Haven" }],
  creator: "Brew Haven",
  metadataBase: new URL("https://brewhaven.com"), // Базовый URL для метаданных
  openGraph: {
    title: "Brew Haven - Artisan Coffee",
    description: "Лучший кофе в городе с ручной обработкой",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}