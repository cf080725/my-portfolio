import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Scene from "@/components/Scene";
import CursorFollower from "@/components/CursorFollower";
import Preloader from "@/components/Preloader";
import FilmGrain from "@/components/FilmGrain";
import ZenMeditationOverlay from "@/components/ZenMeditationOverlay";
import NavigationRail from "@/components/NavigationRail";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "程福 | Interactive Creative Technologist",
  description: "程福的交互式个人作品集：WebGL、物理交互、AI 工作流与视觉重构。",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="is-preloading">
      <head>
        <link rel="preload" as="font" href="/font.ttf" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <FilmGrain />
        <ZenMeditationOverlay />
        <Preloader />
        <CustomCursor />
        <CursorFollower />
        <Scene />
        <SmoothScroll>
          <NavigationRail />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
