import type { Metadata } from "next";
import "./globals.css";
import { withBase } from "@/lib/base-path";
import { GameEventOverlay } from "@/components/game-event-overlay";
import { CardConsole } from "@/components/card-console";
import { CardPlayOverlay } from "@/components/card-play-overlay";
import { PenaltyOverlay } from "@/components/penalty-overlay";
import { WinnerOverlay } from "@/components/winner-overlay";
import { PendingActionOverlay } from "@/components/pending-action-overlay";
import { SurrenderOverlay } from "@/components/surrender-overlay";

export const metadata: Metadata = {
  metadataBase: new URL("https://stoxclash.alfalock.ch"),
  title: "Stox Clash Online",
  description: "Das digitale Börsenspiel mit Game-PIN, Markt und gemeinsamer Buchhaltung.",
  icons: {
    icon: withBase("/favicon.png"),
    shortcut: withBase("/favicon.png"),
    apple: withBase("/apple-icon.png"),
  },
  openGraph: {
    title: "Stox Clash Online",
    images: [withBase("/stox-clash-logo.jpg")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="antialiased">{children}<CardConsole /><GameEventOverlay /><CardPlayOverlay /><PenaltyOverlay /><PendingActionOverlay /><WinnerOverlay /><SurrenderOverlay /></body>
    </html>
  );
}
