import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AstraCore: футбольная аналитика",
  description: "Учебный проект: футбольная аналитика, UI Kit и панель администратора",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
