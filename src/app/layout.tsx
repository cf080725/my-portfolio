import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Scene from "@/components/Scene";
import CursorFollower from "@/components/CursorFollower";
import Preloader from "@/components/Preloader";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "A E T H E R | Portfolio",
  description: "Next-Gen Portfolio built with Next.js & WebGL",
};

// Invisible Image Preloader Component
function ImagePreloader() {
  return (
    <div style={{ display: "none" }} aria-hidden="true">
      <link rel="preload" as="image" href="/sunrise_realistic.png" />
      <link rel="preload" as="image" href="/noon_realistic.png" />
      <link rel="preload" as="image" href="/sunset_realistic.png" />
      <link rel="preload" as="image" href="/coding.png" />
      <link rel="preload" as="image" href="/visual_reconstruction.png" />
      <link rel="preload" as="image" href="/Snipaste_2026-08-12_20-30-26.png" />
      <link rel="preload" as="image" href="/Snipaste_2026-08-12_20-35-35.png" />
      <link rel="preload" as="fetch" href="/environment.hdr" crossOrigin="anonymous" />
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preload" as="font" href="/font.ttf" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <ImagePreloader />
        <Preloader />
        <CustomCursor />
        <CursorFollower />
        <Scene />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
