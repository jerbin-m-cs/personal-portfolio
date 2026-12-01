
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Stars,
  Sparkles,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";

function EnergyCore() {
  const groupRef = useRef();
  const wireRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.12,
        0.04
      );
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.08;
    }
  });

  return (
    <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={groupRef}>
        {/* Glowing energy core */}
        <mesh>
          <icosahedronGeometry args={[1.35, 5]} />
          <MeshDistortMaterial
            color="#0875b9"
            emissive="#003b80"
            emissiveIntensity={0.8}
            metalness={0.75}
            roughness={0.22}
            distort={0.18}
            speed={1.5}
          />
        </mesh>

        {/* Geometric wireframe shell */}
        <mesh ref={wireRef} scale={1.015}>
          <icosahedronGeometry args={[1.35, 2]} />
          <meshBasicMaterial
            color="#00d9ff"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Cyan orbital ring */}
        <mesh rotation={[1.15, 0.2, 0.3]}>
          <torusGeometry args={[1.7, 0.014, 16, 160]} />
          <meshBasicMaterial color="#00d9ff" />
        </mesh>

        {/* Violet orbital ring */}
        <mesh rotation={[0.45, 1.1, 0.8]}>
          <torusGeometry args={[1.85, 0.009, 16, 160]} />
          <meshBasicMaterial
            color="#a855f7"
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Outer energy ring */}
        <mesh rotation={[1.5, 0.7, 0.2]}>
          <torusGeometry args={[1.95, 0.006, 12, 160]} />
          <meshBasicMaterial
            color="#ec4899"
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Energy lights */}
        <pointLight
          position={[1.5, 1, 1.5]}
          intensity={12}
          color="#00d9ff"
        />
        <pointLight
          position={[-1.5, -1, 1]}
          intensity={10}
          color="#8b5cf6"
        />
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.7} />

      <pointLight
        position={[4, 4, 5]}
        intensity={25}
        color="#00d9ff"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={20}
        color="#8b5cf6"
      />

      <Stars
        radius={80}
        depth={50}
        count={1800}
        factor={4}
        fade
        speed={0.5}
      />

      <Sparkles
        count={50}
        scale={4.5}
        size={2.5}
        speed={0.4}
        color="#00d9ff"
      />

      <EnergyCore />
    </>
  );
}

function HeroScene() {
  return (
    <div className="hero-3d">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        performance={{ min: 0.5 }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

export default HeroScene;
