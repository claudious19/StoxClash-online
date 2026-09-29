import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stox Clash Online",
  description: "Das digitale Börsenspiel mit Game-PIN, Markt und gemeinsamer Buchhaltung.",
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
    <html lang="de">
      <body className="antialiased">{children}</body>
    </html>
  );
}
