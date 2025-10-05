import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";

function FancyTorusKnot() {
  const meshRef = useRef();

  // Auto-rotate
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.004;
      meshRef.current.rotation.y += 0.006;
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* High-detail braided torus knot */}
      <torusKnotGeometry args={[1, 0.4, 400, 64]} />

      <meshPhysicalMaterial
        color={"#6a0dad"}              // Purple base color
        metalness={1}
        roughness={0.05}
        clearcoat={1}
        clearcoatRoughness={0}
        iridescence={1}                // Rainbow shine
        iridescenceIOR={1.3}
        iridescenceThicknessRange={[300, 1500]}
        reflectivity={1}
      />
    </mesh>
  );
}

export default function ThreeDObject() {
  return (
    <Canvas style={{ height: "100vh", width: "100%", background: "black" }}>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={2} />

      {/* Object */}
      <FancyTorusKnot />

      {/* Environment for rainbow reflections */}
      <Environment preset="sunset" />

      {/* Camera controls */}
      <OrbitControls enableZoom={true} />
    </Canvas>
  );
}
