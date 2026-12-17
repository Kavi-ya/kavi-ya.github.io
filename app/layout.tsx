import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import TitleAnimation from "./components/TitleAnimation";
import CustomCursor from "./components/CustomCursor";
import CustomContextMenu from "./components/CustomContextMenu";
import ServiceWorkerRegister from "./components/ServiceWorkerRegister";
import StylesheetLoader from "./components/StylesheetLoader";
import dynamic from "next/dynamic";

// Lazy load the matrix rain so it never blocks first paint
const MatrixBackgroundDynamic = dynamic(() => import("./components/MatrixBackground"), {
  ssr: false,
  loading: () => null,
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Kavindu Sahan Silva · Cyber Security Portfolio",
  description:
    "Cyber security undergraduate at SLIIT: penetration testing, network security, CTFs and defensive tooling such as Rampart, a FortiGate security dashboard.",
};

export const viewport: Viewport = {
  themeColor: "#05080a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={`dark ${inter.variable} ${mono.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://cdnjs.cloudflare.com" />
        <link rel="dns-prefetch" href="https://unpkg.com" />
      </head>
      <body>
        <TitleAnimation />
        <div className="crt-overlay" aria-hidden="true" />
        <MatrixBackgroundDynamic />
        <CustomCursor />
        <CustomContextMenu />
        <StylesheetLoader />
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
