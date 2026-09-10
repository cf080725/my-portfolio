"use client";

import { Component, Suspense, useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text, Environment, MeshTransmissionMaterial, Float } from "@react-three/drei";
import * as THREE from "three";
import { getPreloadSnapshot, getServerPreloadSnapshot, markAssetFailed, markAssetReady, subscribePreload } from "@/lib/preload";
import { useViewportWidth } from "@/lib/useViewportWidth";

const readyTextLayers = new Set<string>();

function SceneWarmup() {
  const compiling = useRef(false);
  const compiled = useRef(false);
  const paintedFrames = useRef(0);
  useFrame(({ gl, scene, camera }) => {
    if (!compiling.current && readyTextLayers.size === 4) {
      compiling.current = true;
      void gl.compileAsync(scene, camera).then(() => {
        compiled.current = true;
      }).catch(() => markAssetFailed("scene"));
    }
    if (compiled.current && ++paintedFrames.current === 3) markAssetReady("scene");
  });
  return null;
}

function SceneUnavailable() {
  useEffect(() => { markAssetFailed("scene"); }, []);
  return null;
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <SceneUnavailable /> : this.props.children; }
}

// --- Realistic Water / Liquid Dark Matter ---
function LiquidDarkMatter({ isMobile }: { isMobile: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometryRef = useRef<THREE.PlaneGeometry>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const ripples = useRef<{ x: number; y: number; time: number; strength: number }[]>([]);
  const lastMouse = useRef({ x: 0, y: 0 });
  const pendingTouchRipple = useRef(false);

  const gridX = isMobile ? 64 : 140;
  const gridY = isMobile ? 64 : 140;

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        if (e.type === "touchstart") pendingTouchRipple.current = true;
        mouse.current.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchstart", onTouchMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchstart", onTouchMove);
    };
  }, []);

  useFrame((state) => {
    if (!geometryRef.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = geometryRef.current.attributes.position;
    
    const mouseWorldX = mouse.current.x * (viewport.width / 2);
    const mouseWorldY = mouse.current.y * (viewport.height / 2);

    // Spawn new ripples if pointer moves fast enough
    const dxM = mouseWorldX - lastMouse.current.x;
    const dyM = mouseWorldY - lastMouse.current.y;
    const speed = Math.sqrt(dxM * dxM + dyM * dyM);
    
    const lastRippleTime = ripples.current.length > 0 ? ripples.current[ripples.current.length - 1].time : 0;
    
    if (pendingTouchRipple.current || (speed > 0.03 && time - lastRippleTime > 0.04)) {
      ripples.current.push({
        x: mouseWorldX,
        y: mouseWorldY,
        time: time,
        strength: Math.min(Math.max(speed * 0.8, pendingTouchRipple.current ? 1 : 0.6), 2.2)
      });
      pendingTouchRipple.current = false;
      if (ripples.current.length > (isMobile ? 12 : 50)) {
        ripples.current.shift();
      }
    }
    lastMouse.current.x = mouseWorldX;
    lastMouse.current.y = mouseWorldY;

    ripples.current = ripples.current.filter(r => time - r.time < 3.0);

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      
      // Ambient gentle ocean swells
      let z = Math.sin(x * 0.1 + time * 0.5) * 0.5 + Math.cos(y * 0.15 + time * 0.7) * 0.5;
      
      // Calculate water ripples
      for (let j = 0; j < ripples.current.length; j++) {
        const r = ripples.current[j];
        const dx = x - r.x;
        const dy = y - r.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const age = time - r.time;
        
        const ageFalloff = Math.max(0, 1 - age / 3.0);
        const waveFront = age * 15;
        const distFromFront = dist - waveFront;
        
        if (dist < waveFront + 10 && ageFalloff > 0) {
           const phase = distFromFront * 1.2;
           const amplitude = ageFalloff * r.strength * 1.5;
           const envelope = Math.exp(-Math.abs(distFromFront) * 0.25);
           z += Math.cos(phase) * envelope * amplitude;
        }
      }

      // Small wake at pointer position
      const dxC = x - mouseWorldX;
      const dyC = y - mouseWorldY;
      const distC = Math.sqrt(dxC * dxC + dyC * dyC);
      if (distC < 4) {
        z -= (1 - distC / 4) * 1.0;
      }
      
      posAttr.setZ(i, z);
    }
    
    posAttr.needsUpdate = true;
    if (geometryRef.current) {
      geometryRef.current.computeVertexNormals();
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry ref={geometryRef} args={[120, 120, gridX, gridY]} />
      <meshPhysicalMaterial 
        color="#070709"
        metalness={0.88}
        roughness={0.22}
        clearcoat={1.0}
        clearcoatRoughness={0.08}
        envMapIntensity={2.2}
      />
    </mesh>
  );
}

// --- Submerged 3D Text ---
function SubmergedText({ isMobile }: { isMobile: boolean }) {
  const mouse = useRef({ x: 0, y: 0 });
  const groupRef = useRef<THREE.Group>(null);
  
  const textSize = isMobile ? 9 : 14;

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.current.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
      }
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, -mouse.current.x * 2.0, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -mouse.current.y * 2.0, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mouse.current.y * 0.12, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.current.x * 0.12, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Background Shadow Layer */}
      <Text
        font="/font.ttf" characters="A E T H R" onSync={() => readyTextLayers.add("shadow")}
        fontSize={textSize}
        letterSpacing={0.15}
        color="#000000"
        position={[0.2, -0.2, -2.0]}
      >
        A E T H E R
      </Text>

      {/* Deep Core Layer */}
      <Text
        font="/font.ttf" characters="A E T H R" onSync={() => readyTextLayers.add("core")}
        fontSize={textSize}
        letterSpacing={0.15}
        color="#ffffff"
        position={[0, 0, -1.0]} 
      >
        A E T H E R
        <meshBasicMaterial color="#333333" transparent opacity={0.4} />
      </Text>

      {/* Floating Glass Refraction Layer */}
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
        <Text
          font="/font.ttf" characters="A E T H R" onSync={() => readyTextLayers.add("glass")}
          fontSize={textSize}
          letterSpacing={0.15}
          position={[0, 0, 0.5]} 
        >
          A E T H E R
          <MeshTransmissionMaterial 
            resolution={isMobile ? 256 : 512}
            samples={isMobile ? 4 : 6}
            backside 
            thickness={2} 
            roughness={0.06} 
            transmission={1} 
            ior={1.28} 
            chromaticAberration={0.045}
            color="#ffffff" 
          />
        </Text>
      </Float>
      
      {/* Surface Layer Chrome Outline */}
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.1}>
        <Text
          font="/font.ttf" characters="A E T H R" onSync={() => readyTextLayers.add("outline")}
          fontSize={textSize}
          letterSpacing={0.15}
          fillOpacity={0}
          strokeWidth={0.02}
          strokeColor="#ffffff"
          strokeOpacity={0.6}
          position={[0, 0, 1.8]} 
        >
          A E T H E R
        </Text>
      </Float>
    </group>
  );
}

// --- Main Scene ---
export default function Scene() {
  const pathname = usePathname();
  const progress = useSyncExternalStore(subscribePreload, getPreloadSnapshot, getServerPreloadSnapshot);
  const viewportWidth = useViewportWidth();
  const isMobile = viewportWidth < 768;
  
  if (viewportWidth === 0) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#020202] overflow-hidden flex items-center justify-center">
      <SceneBoundary>
      <Canvas
        fallback={<SceneUnavailable />}
        frameloop={pathname === "/" && progress.sceneReady ? "demand" : "always"}
        camera={{ position: [0, 0, isMobile ? 42 : 35], fov: isMobile ? 65 : 60 }} 
        dpr={isMobile ? [1, 1.5] : [1, 2]}
      >
        <Suspense fallback={null}>
        <fog attach="fog" args={["#020202", isMobile ? 30 : 15, isMobile ? 75 : 45]} />
        
        {/* Environment Map loaded locally from public/city.hdr */}
        <Environment files="/city.hdr" />
        
        {/* Lighting Setup */}
        <ambientLight intensity={0.5} color="#ffffff" />
        <pointLight position={[10, 20, 15]} intensity={200} color="#ffffff" />
        <directionalLight position={[-20, -10, -5]} intensity={1.5} color="#e5e5e5" />
        <directionalLight position={[20, -10, -5]} intensity={0.8} color="#cccccc" />
        
        <LiquidDarkMatter isMobile={isMobile} />
        <SubmergedText isMobile={isMobile} />
        <SceneWarmup />
        </Suspense>
      </Canvas>
      </SceneBoundary>
    </div>
  );
}
