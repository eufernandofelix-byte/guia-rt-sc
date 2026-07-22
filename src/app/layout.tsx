import type { Metadata, Viewport } from "next";
import { PwaInstaller } from "@/components/PwaInstaller";
import "./globals.css";

export const metadata: Metadata = {
  title: "BeAgro Experience",
  description: "Jornada interativa mobile-first para aprendizagem agro.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "BeAgro",
    statusBarStyle: "black-translucent"
  }
};

export const viewport: Viewport = {
  themeColor: "#137044",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body><PwaInstaller />{children}</body>
    </html>
  );
}
