
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Stars,
  Environment,
} from "@react-three/drei";
import * as THREE from "three";

function ChromeSphere() {
  const sphereRef = useRef();

  useFrame((state, delta) => {
    if (!sphereRef.current) return;

    // Slowly rotate the sphere
    sphereRef.current.rotation.y += delta * 0.15;

    // React to mouse movement
    sphereRef.current.rotation.x = THREE.MathUtils.lerp(
      sphereRef.current.rotation.x,
      state.pointer.y * 0.3,
      0.05
    );

    sphereRef.current.rotation.z = THREE.MathUtils.lerp(
      sphereRef.current.rotation.z,
      -state.pointer.x * 0.3,
      0.05
    );
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={sphereRef}>
        <icosahedronGeometry args={[1.5, 5]} />
        <MeshDistortMaterial
          color="#a8dfff"
          metalness={1}
          roughness={0.12}
          distort={0.12}
          speed={2}
          envMapIntensity={1.5}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.7} />

      <pointLight
        position={[4, 4, 4]}
        intensity={40}
        color="#00d9ff"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={30}
        color="#8b5cf6"
      />

      <Stars
        radius={80}
        depth={50}
        count={1800}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />

      <ChromeSphere />

      <Environment preset="city" />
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
      >
        <Scene />
      </Canvas>
    </div>
  );
}

export default HeroScene;
