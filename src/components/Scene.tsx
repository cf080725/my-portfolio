"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text, Environment, MeshTransmissionMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

// --- Realistic Water / Liquid Dark Matter ---
function LiquidDarkMatter({ isMobile }: { isMobile: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometryRef = useRef<THREE.PlaneGeometry>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const ripples = useRef<{ x: number; y: number; time: number; strength: number }[]>([]);
  const lastMouse = useRef({ x: 0, y: 0 });

  const gridX = isMobile ? 64 : 140;
  const gridY = isMobile ? 64 : 140;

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
    
    if (speed > 0.12 && time - lastRippleTime > 0.08) { 
      ripples.current.push({
        x: mouseWorldX,
        y: mouseWorldY,
        time: time,
        strength: Math.min(Math.max(speed * 0.6, 0.45), 2.0)
      });
      if (ripples.current.length > 30) {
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
        fontSize={textSize}
        letterSpacing={0.15}
        color="#000000"
        position={[0.2, -0.2, -2.0]}
      >
        A E T H E R
      </Text>

      {/* Deep Core Layer */}
      <Text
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
          fontSize={textSize}
          letterSpacing={0.15}
          position={[0, 0, 0.5]} 
        >
          A E T H E R
          <MeshTransmissionMaterial 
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
          fontSize={textSize}
          letterSpacing={0.15}
          fillOpacity={0}
          strokeWidth={0.02}
          strokeColor="rgba(255, 255, 255, 0.6)"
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
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#020202] overflow-hidden flex items-center justify-center">
      <Canvas 
        camera={{ position: [0, 0, isMobile ? 42 : 35], fov: isMobile ? 65 : 60 }} 
        dpr={isMobile ? [1, 1.5] : [1, 2]}
      >
        <fog attach="fog" args={["#020202", 15, 45]} />
        
        {/* Environment Map loaded locally from public/city.hdr */}
        <Environment files="/city.hdr" />
        
        {/* Lighting Setup */}
        <ambientLight intensity={0.5} color="#ffffff" />
        <pointLight position={[10, 20, 15]} intensity={200} color="#ffffff" />
        <directionalLight position={[-20, -10, -5]} intensity={1.5} color="#e5e5e5" />
        <directionalLight position={[20, -10, -5]} intensity={0.8} color="#cccccc" />
        
        <LiquidDarkMatter isMobile={isMobile} />
        <SubmergedText isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
