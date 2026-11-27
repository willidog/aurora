import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";
import PwaRegister from "@/components/PwaRegister";
import Nav from "@/components/Nav";

const display = Baloo_2({ subsets: ["latin"], variable: "--font-display", weight: ["600", "800"] });
const body = Nunito({ subsets: ["latin"], variable: "--font-body", weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Aurora",
  description: "Tu espacio personal para crecer, a tu ritmo.",
  manifest: "/manifest.webmanifest",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F4978E", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body>
        <PwaRegister />
        {children}
        <Nav />
      </body>
    </html>
  );
}
