 "use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Core() {
  const group = useRef<THREE.Group | null>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.13;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.08;
  });

  return (
    <group ref={group}>
      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.45}>
        <mesh>
          <icosahedronGeometry args={[1.12, 5]} />
          <MeshDistortMaterial
            color="#6d011a"
            roughness={0.18}
            metalness={0.72}
            distort={0.24}
            speed={1.4}
          />
        </mesh>
      </Float>
      <mesh rotation={[Math.PI / 2.4, 0.1, 0.25]}>
        <torusGeometry args={[1.55, 0.012, 12, 180]} />
        <meshBasicMaterial color="#f5f5f5" transparent opacity={0.58} />
      </mesh>
      <mesh rotation={[0.5, 0.8, 0.2]}>
        <torusGeometry args={[1.82, 0.008, 10, 180]} />
        <meshBasicMaterial color="#a20a2b" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5.3], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.65} />
        <pointLight position={[3, 2, 3]} intensity={24} color="#ff304d" />
        <pointLight position={[-3, -1, 2]} intensity={10} color="#ffffff" />
        <Core />
        <Sparkles count={48} scale={5.8} size={1.8} speed={0.18} color="#ffccd3" />
      </Canvas>
    </div>
  );
}
