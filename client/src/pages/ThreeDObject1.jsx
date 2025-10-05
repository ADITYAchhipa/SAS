import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Gear() {
  const mesh = useRef();

  // Auto rotation
  useFrame(() => {
    mesh.current.rotation.z += 0.01;
  });

  // Gear geometry using Torus with teeth-like extrusion
  const geometry = new THREE.TorusGeometry(1, 0.4, 32, 100);

  return (
    <mesh ref={mesh} geometry={geometry}>
      {/* Metallic rainbow shader */}
      <meshStandardMaterial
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
    <Canvas style={{ height: "100vh", width: "100%" }}>
      {/* Lights */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <pointLight position={[-5, -5, -5]} intensity={1.5} />

      {/* Gear */}
      <Gear />

      {/* Controls */}
      <OrbitControls enableZoom={true} />
    </Canvas>
  );
}
