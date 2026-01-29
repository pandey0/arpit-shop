"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, ContactShadows, Box } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function VoxelDude({ activeCardId }: { activeCardId: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current || !leftArmRef.current || !rightArmRef.current || !headRef.current) return;
    const t = state.clock.getElapsedTime();

    // Base Breathing
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, Math.sin(t * 0.5) * 0.1, 0.1);

    // State Animations
    switch (activeCardId) {
      case "intro": // WAVING
        rightArmRef.current.rotation.z = Math.PI - 0.5 + Math.sin(t * 8) * 0.5;
        rightArmRef.current.position.y = 0.2;
        headRef.current.rotation.y = Math.sin(t * 2) * 0.2;
        leftArmRef.current.rotation.x = Math.sin(t) * 0.1;
        break;

      case "skills": // TYPING (Hacker Mode)
        leftArmRef.current.rotation.x = -1.5 + Math.sin(t * 15) * 0.1;
        rightArmRef.current.rotation.x = -1.5 + Math.cos(t * 15) * 0.1;
        rightArmRef.current.rotation.z = 0; 
        headRef.current.rotation.x = 0.3;
        break;

      case "status": // COOL / CONFIDENT
        leftArmRef.current.rotation.x = 0;
        rightArmRef.current.rotation.z = 0;
        headRef.current.rotation.x = Math.sin(t * 2) * 0.1;
        break;

      case "cta": // CELEBRATING
        leftArmRef.current.rotation.z = 2.5 + Math.sin(t * 5) * 0.2;
        rightArmRef.current.rotation.z = -2.5 - Math.sin(t * 5) * 0.2;
        headRef.current.rotation.y = Math.sin(t * 5) * 0.5;
        break;
        
      default:
        rightArmRef.current.rotation.z = 0;
        leftArmRef.current.rotation.z = 0;
        headRef.current.rotation.x = 0;
    }
  });

  // Colors adapted for Dark Mode contrast
  const skinColor = "#fca5a5"; 
  const shirtColor = "#10b981"; // Neon Green Shirt (Matrix Style)
  const pantsColor = "#1f2937"; // Dark Grey Pants

  return (
    <group ref={groupRef}>
      {/* HEAD */}
      <Box ref={headRef} args={[0.5, 0.5, 0.5]} position={[0, 0.75, 0]}>
        <meshStandardMaterial color={skinColor} />
        {/* Sunglasses */}
        <Box args={[0.52, 0.12, 0.1]} position={[0, 0.05, 0.22]}>
          <meshStandardMaterial color="black" roughness={0.2} />
        </Box>
      </Box>

      {/* BODY */}
      <Box args={[0.6, 0.7, 0.3]} position={[0, 0.1, 0]}>
        <meshStandardMaterial color={shirtColor} />
      </Box>

      {/* ARMS */}
      <group position={[-0.45, 0.35, 0]}>
        <Box ref={leftArmRef} args={[0.2, 0.6, 0.2]} position={[0, -0.2, 0]}>
            <meshStandardMaterial color={skinColor} />
            <Box args={[0.22, 0.2, 0.22]} position={[0, 0.2, 0]}>
                <meshStandardMaterial color={shirtColor} />
            </Box>
        </Box>
      </group>

      <group position={[0.45, 0.35, 0]}>
        <Box ref={rightArmRef} args={[0.2, 0.6, 0.2]} position={[0, -0.2, 0]}>
            <meshStandardMaterial color={skinColor} />
             <Box args={[0.22, 0.2, 0.22]} position={[0, 0.2, 0]}>
                <meshStandardMaterial color={shirtColor} />
            </Box>
        </Box>
      </group>

      {/* LEGS */}
      <Box args={[0.25, 0.6, 0.25]} position={[-0.16, -0.55, 0]}>
        <meshStandardMaterial color={pantsColor} />
      </Box>
      <Box args={[0.25, 0.6, 0.25]} position={[0.16, -0.55, 0]}>
        <meshStandardMaterial color={pantsColor} />
      </Box>
    </group>
  );
}

export default function AvatarScene({ activeCardId }: { activeCardId: string }) {
  return (
    <div className="w-full h-full min-h-[300px]">
      <Canvas camera={{ position: [2, 1, 3], fov: 40 }}>
        {/* Stronger Lights for Dark Mode Visibility */}
        <ambientLight intensity={0.8} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} color="#4ade80" /> 
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#blue" />
        
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <VoxelDude activeCardId={activeCardId} />
        </Float>

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}