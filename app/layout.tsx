import type { Metadata } from "next";
import "./globals.css";
import { GameEventOverlay } from "@/components/game-event-overlay";
import { CardConsole } from "@/components/card-console";
import { CardPlayOverlay } from "@/components/card-play-overlay";
import { PenaltyOverlay } from "@/components/penalty-overlay";
import { WinnerOverlay } from "@/components/winner-overlay";
import { PendingActionOverlay } from "@/components/pending-action-overlay";
import { SurrenderOverlay } from "@/components/surrender-overlay";

export const metadata: Metadata = {
  title: "Stox Clash Online",
  description: "Das digitale Börsenspiel mit Game-PIN, Markt und gemeinsamer Buchhaltung.",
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
      <body className="antialiased">{children}<CardConsole /><GameEventOverlay /><CardPlayOverlay /><PenaltyOverlay /><PendingActionOverlay /><WinnerOverlay /><SurrenderOverlay /></body>
    </html>
  );
}
