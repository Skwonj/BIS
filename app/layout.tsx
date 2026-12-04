import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BIS — Be there. Meet your people.",
  description: "Find your people at concerts, festivals, sports and city events."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}