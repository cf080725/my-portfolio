import PhysicsCanvas from "@/components/PhysicsCanvas";

export const metadata = {
  title: "程福 | AETHER Interactive System",
  description: "探索程福的 WebGL、物理交互、AI 工作流与视觉重构作品。",
};

export default function Home() {
  return (
    <main className="h-[100dvh] w-full overflow-hidden bg-black selection:bg-white/20">
      <PhysicsCanvas />
    </main>
  );
}
