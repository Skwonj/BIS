import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BIS — Be there. Meet your people.",
  description: "Find your people at concerts, festivals, sports and city events.",
  manifest: "/BIS/manifest.json",
  icons: { icon: "/BIS/icon.svg", apple: "/BIS/icon.svg" },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "BIS" },
  applicationName: "BIS",
  themeColor: "#090713"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
