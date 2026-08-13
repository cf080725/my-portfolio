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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <Preloader />
        <CustomCursor />
        <CursorFollower />
        <Scene />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
