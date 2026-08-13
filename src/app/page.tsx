import PhysicsCanvas from "@/components/PhysicsCanvas";

export const metadata = {
  title: "Interactive Resume | Physics",
  description: "An interactive physics-based home page.",
};

export default function Home() {
  return (
    <main className="w-full h-screen overflow-hidden bg-black selection:bg-white/20">
      <PhysicsCanvas />
    </main>
  );
}
