"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text, Environment, MeshTransmissionMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

// --- Realistic Water / Liquid Dark Matter ---
function LiquidDarkMatter() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometryRef = useRef<THREE.PlaneGeometry>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const ripples = useRef<{ x: number; y: number; time: number; strength: number }[]>([]);
  const lastMouse = useRef({ x: 0, y: 0 });

  const gridX = 150; // Increased resolution for smoother water
  const gridY = 150;

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useFrame((state) => {
    if (!geometryRef.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = geometryRef.current.attributes.position;
    
    const mouseWorldX = mouse.current.x * (viewport.width / 2);
    const mouseWorldY = mouse.current.y * (viewport.height / 2);

    // Spawn new ripples if mouse moves fast enough (like dragging a finger in water)
    const dxM = mouseWorldX - lastMouse.current.x;
    const dyM = mouseWorldY - lastMouse.current.y;
    const speed = Math.sqrt(dxM * dxM + dyM * dyM);
    
    const lastRippleTime = ripples.current.length > 0 ? ripples.current[ripples.current.length - 1].time : 0;
    
    // Increased speed threshold and added 150ms throttle to prevent messy waves
    if (speed > 1.5 && time - lastRippleTime > 0.15) { 
      ripples.current.push({
        x: mouseWorldX,
        y: mouseWorldY,
        time: time,
        strength: Math.min(speed * 0.3, 1.5)
      });
      if (ripples.current.length > 25) {
        ripples.current.shift();
      }
      lastMouse.current.x = mouseWorldX;
      lastMouse.current.y = mouseWorldY;
    }

    ripples.current = ripples.current.filter(r => time - r.time < 3.0);

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      
      // Ambient gentle ocean swells
      let z = Math.sin(x * 0.1 + time * 0.5) * 0.5 + Math.cos(y * 0.15 + time * 0.7) * 0.5;
      
      // Calculate true water ripples (Bessel-like damped sine waves)
      let rippleZ = 0;
      for (let j = 0; j < ripples.current.length; j++) {
        const r = ripples.current[j];
        const dx = x - r.x;
        const dy = y - r.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const age = time - r.time;
        
        const ageFalloff = Math.max(0, 1 - age / 3.0); // Fades over 3 seconds
        const waveFront = age * 15; // Wave propagation speed
        const distFromFront = dist - waveFront;
        
        // Only calculate if the wave has reached this vertex
        if (dist < waveFront + 10 && ageFalloff > 0) {
           // Ringing sine wave trailing behind the wavefront
           const phase = distFromFront * 1.2; // Frequency of the rings
           const amplitude = ageFalloff * r.strength * 1.5;
           // Envelope creates a packet of waves (like a drop in a pond)
           const envelope = Math.exp(-Math.abs(distFromFront) * 0.25);
           rippleZ += Math.cos(phase) * envelope * amplitude;
        }
      }
      z += rippleZ;

      // Small constant wake at the cursor tip
      const dxC = x - mouseWorldX;
      const dyC = y - mouseWorldY;
      const distC = Math.sqrt(dxC * dxC + dyC * dyC);
      if (distC < 4) {
        z -= (1 - distC / 4) * 1.0;
      }
      
      posAttr.setZ(i, z);
    }
    
    posAttr.needsUpdate = true;
    geometryRef.current.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry ref={geometryRef} args={[120, 120, gridX, gridY]} />
      <meshPhysicalMaterial 
        color="#0a0a0a"
        metalness={0.9}
        roughness={0.15}
        clearcoat={1.0}
        clearcoatRoughness={0.0}
        envMapIntensity={2.0} // Amplify the reflections!
      />
    </mesh>
  );
}

// --- Submerged 3D Text ---
function SubmergedText() {
  const mouse = useRef({ x: 0, y: 0 });
  const groupRef = useRef<THREE.Group>(null);
  
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, -mouse.current.x * 2.5, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -mouse.current.y * 2.5, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mouse.current.y * 0.15, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.current.x * 0.15, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Background Shadow / Ambient Occlusion Layer */}
      <Text
        fontSize={14}
        letterSpacing={0.15}
        color="#000000"
        position={[0.2, -0.2, -2.0]}
      >
        A E T H E R
      </Text>

      {/* Deep Core Layer: Very dim, mysterious glow */}
      <Text
        fontSize={14}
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
          fontSize={14}
          letterSpacing={0.15}
          position={[0, 0, 0.5]} 
        >
          A E T H E R
          <MeshTransmissionMaterial 
            backside 
            thickness={2} 
            roughness={0.05} 
            transmission={1} 
            ior={1.2} 
            chromaticAberration={0.03}
            color="#ffffff" 
          />
        </Text>
      </Float>
      
      {/* Surface Layer: Crisp, premium silver chrome outline */}
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.1}>
        <Text
          fontSize={14}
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
  useEffect(() => setMounted(true), []);
  
  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#020202] overflow-hidden flex items-center justify-center">
      <Canvas camera={{ position: [0, 0, 35], fov: 60 }} dpr={[1, 2]}>
        <fog attach="fog" args={["#020202", 15, 45]} />
        
        {/* Environment Map is CRITICAL for realistic water reflections */}
        {/* We use a solid black/dark environment instead of preset="city" to avoid hanging downloads on mobile */}
        <Environment background={false}>
          <mesh>
            <sphereGeometry args={[50, 64, 64]} />
            <meshBasicMaterial color="#111111" side={THREE.BackSide} />
          </mesh>
        </Environment>
        
        {/* Lighting Setup - Strictly Monochrome Premium */}
        <ambientLight intensity={1.5} color="#ffffff" />
        <pointLight position={[10, 20, 15]} intensity={300} color="#ffffff" />
        <directionalLight position={[-20, -10, -5]} intensity={2.5} color="#e5e5e5" />
        <directionalLight position={[20, -10, -5]} intensity={1.5} color="#cccccc" />
        
        <LiquidDarkMatter />
        <SubmergedText />
      </Canvas>
    </div>
  );
}
