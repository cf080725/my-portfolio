"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { useState, useRef, Suspense } from "react";
import { ArrowUpRight, GitFork, X } from "lucide-react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

const projects = [
  {
    id: 1,
    title: "AI 本地知识库助手",
    eyebrow: "LLM // RAG",
    desc: "基于开源模型与本地知识库构建的垂直领域小工具，重点解决长文本信息提取与碎片化资料检索的效率问题。",
    detail: "从资料切分、检索策略到提示词编排，围绕真实的信息整理场景构建一条可复用的本地工作流。",
    tags: ["Python", "RAG", "Prompt Engineering"],
    highlights: ["本地资料检索", "长文本提取", "可复用工作流"],
    position: [-3, 1, 0] as [number, number, number],
    rotation: [0, 0.3, 0] as [number, number, number],
    category: "AI"
  },
  {
    id: 2,
    title: "极简主义技术自留地",
    eyebrow: "WEB // NEXT.JS",
    desc: "从零构建的个人交互作品集，用实时探灯、液体场景和滚动叙事把工程能力转化为可玩的视觉体验。",
    detail: "这个站点本身就是一项实验：让 Next.js、Framer Motion、Matter.js、Three.js 和触摸交互共同服务于一个极简的视觉系统。",
    tags: ["Next.js", "WebGL", "Framer Motion", "Tailwind"],
    highlights: ["实时探灯", "响应式交互", "双页面系统"],
    source: "https://github.com/cf080725/my-portfolio",
    position: [3, -1, -2] as [number, number, number],
    rotation: [0, -0.3, 0] as [number, number, number],
    category: "WEB"
  },
];

// 3D 悬浮屏幕组件
function FloatingScreen({ project, isSelected, onClick }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current && !isSelected) {
      // 悬浮动画
      meshRef.current.position.y = project.position[1] + Math.sin(state.clock.elapsedTime + project.id) * 0.1;

      // hover 时轻微转正
      if (hovered) {
        meshRef.current.rotation.y += (0 - meshRef.current.rotation.y) * 0.05;
      } else {
        meshRef.current.rotation.y += (project.rotation[1] - meshRef.current.rotation.y) * 0.05;
      }
    }
  });

  return (
    <group position={project.position}>
      <mesh
        ref={meshRef}
        rotation={project.rotation}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* 屏幕平面 */}
        <planeGeometry args={[3.5, 2.5]} />
        <meshStandardMaterial
          color="#0a0a0a"
          emissive={hovered ? "#1a1a1a" : "#000000"}
          emissiveIntensity={0.5}
          transparent
          opacity={0.95}
        />

        {/* 屏幕内容 */}
        <Html
          transform
          occlude
          distanceFactor={1.5}
          position={[0, 0, 0.01]}
          style={{
            width: "350px",
            height: "250px",
            transition: "all 0.3s",
            pointerEvents: hovered ? "auto" : "none",
          }}
        >
          <div className="flex h-full w-full flex-col justify-between p-6 text-white">
            <div>
              <div className="mb-2 font-mono text-[8px] tracking-[0.25em] text-white/40 uppercase">
                {String(project.id).padStart(2, "0")} / CASE FILE
              </div>
              <div className="mb-2 font-mono text-[9px] tracking-[0.22em] text-white/50">
                {project.eyebrow}
              </div>
              <h3 className="mb-3 text-base font-medium tracking-wide text-white">
                {project.title}
              </h3>
              <p className="text-xs leading-relaxed text-white/60">
                {project.desc}
              </p>
            </div>
            <div className="flex items-center gap-2 text-[9px] font-mono text-white/40">
              <ArrowUpRight size={12} />
              <span>CLICK TO EXPAND</span>
            </div>
          </div>
        </Html>
      </mesh>

      {/* 发光边框 */}
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(3.5, 2.5)]} />
        <lineBasicMaterial
          color={hovered ? "#ffffff" : "#666666"}
          transparent
          opacity={hovered ? 0.6 : 0.2}
        />
      </lineSegments>

      {/* 屏幕光晕 */}
      {hovered && (
        <pointLight
          position={[0, 0, 0.5]}
          intensity={0.5}
          distance={5}
          color="#ffffff"
        />
      )}
    </group>
  );
}

// 背景网格
function BackgroundGrid() {
  return (
    <group>
      <gridHelper
        args={[50, 50, 0x222222, 0x111111]}
        position={[0, -5, 0]}
        rotation={[0, 0, 0]}
      />
      <gridHelper
        args={[50, 50, 0x111111, 0x0a0a0a]}
        position={[0, 0, -10]}
        rotation={[Math.PI / 2, 0, 0]}
      />
    </group>
  );
}

export default function ProjectDeck3D() {
  const [selected, setSelected] = useState<typeof projects[number] | null>(null);

  return (
    <>
      {/* 3D Canvas */}
      <div className="relative h-[600px] w-full rounded-xl border border-white/10 bg-black overflow-hidden">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            {/* 环境光 */}
            <ambientLight intensity={0.3} />
            <pointLight position={[10, 10, 10]} intensity={0.5} />
            <pointLight position={[-10, -10, -10]} intensity={0.3} />

            {/* 背景网格 */}
            <BackgroundGrid />

            {/* 项目屏幕 */}
            {projects.map((project) => (
              <FloatingScreen
                key={project.id}
                project={project}
                isSelected={selected?.id === project.id}
                onClick={() => setSelected(project)}
              />
            ))}

            {/* 相机控制 */}
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              maxDistance={15}
              minDistance={5}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 4}
            />
          </Suspense>
        </Canvas>

        {/* 操作提示 */}
        <div className="absolute bottom-4 left-4 font-mono text-[9px] tracking-[0.2em] text-white/30 pointer-events-none">
          <div>DRAG TO ROTATE</div>
          <div className="mt-1">SCROLL TO ZOOM</div>
          <div className="mt-1">CLICK SCREEN TO VIEW</div>
        </div>

        {/* 分类过滤 */}
        <div className="absolute top-4 right-4 flex gap-2">
          {["ALL", "AI", "WEB", "VIDEO", "DESIGN"].map((cat) => (
            <button
              key={cat}
              className="border border-white/10 bg-black/50 backdrop-blur-sm px-3 py-1.5 font-mono text-[9px] tracking-[0.2em] text-white/40 hover:text-white hover:border-white/30 transition-all"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 详情面板（保持原有的侧边栏） */}
      <div className={`fixed inset-0 z-[240] transition-opacity duration-300 ${selected ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}>
        <button type="button" aria-label="Close project details" onClick={() => setSelected(null)} className="absolute inset-0 h-full w-full bg-black/75 backdrop-blur-sm" />
        <aside className={`absolute right-0 top-0 flex h-full w-full max-w-xl flex-col border-l border-white/15 bg-[#070707] p-6 transition-transform duration-500 sm:p-10 ${selected ? "translate-x-0" : "translate-x-full"}`} role="dialog" aria-modal="true" aria-label="Project details">
          {selected && (
            <>
              <div className="flex items-start justify-between border-b border-white/10 pb-6">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.28em] text-white/35">PROJECT CASE FILE</div>
                  <h3 className="mt-4 max-w-[18ch] text-3xl font-light leading-tight tracking-tight text-white">{selected.title}</h3>
                </div>
                <button type="button" onClick={() => setSelected(null)} aria-label="Close project details" className="text-white/55 hover:text-white">
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-8">
                <p className="text-base font-light leading-relaxed text-white/70">{selected.detail}</p>
                <div className="mt-10 border-y border-white/10 py-6">
                  <div className="font-mono text-[10px] tracking-[0.25em] text-white/35">HIGHLIGHTS</div>
                  <div className="mt-5 flex flex-col gap-3">
                    {selected.highlights.map((item, index) => (
                      <div key={item} className="flex items-center gap-4 font-mono text-xs tracking-[0.15em] text-white/65">
                        <span className="text-white/25">0{index + 1}</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span key={tag} className="border border-white/15 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white/55">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="border-t border-white/10 pt-6">
                {selected.source ? (
                  <a href={selected.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border border-white/30 px-4 py-3 font-mono text-[10px] tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black">
                    <GitFork size={14} strokeWidth={1.5} />
                    VIEW SOURCE
                  </a>
                ) : (
                  <span className="border border-white/10 px-4 py-3 font-mono text-[10px] tracking-[0.2em] text-white/35">CASE STUDY IN PROGRESS</span>
                )}
              </div>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
