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

    // --- BASE BREATHING ANIMATION ---
    // Smooth floating handled by <Float>, but we add subtle body sway
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, Math.sin(t * 0.5) * 0.1, 0.1);

    // --- STATE BASED ANIMATIONS ---
    switch (activeCardId) {
      case "intro": // WAVING
        // Right arm waves quickly
        rightArmRef.current.rotation.z = Math.PI - 0.5 + Math.sin(t * 8) * 0.5;
        rightArmRef.current.position.y = 0.2;
        // Head looks slightly left/right
        headRef.current.rotation.y = Math.sin(t * 2) * 0.2;
        // Left arm idle
        leftArmRef.current.rotation.x = Math.sin(t) * 0.1;
        break;

      case "skills": // TYPING / WORKING
        // Both arms stick out forward and wiggle
        leftArmRef.current.rotation.x = -1.5 + Math.sin(t * 15) * 0.1;
        rightArmRef.current.rotation.x = -1.5 + Math.cos(t * 15) * 0.1;
        rightArmRef.current.rotation.z = 0; // Reset wave
        // Head looks down at "keyboard"
        headRef.current.rotation.x = 0.3;
        break;

      case "status": // CONFIDENT / COOL
        // Arms crossed or steady
        leftArmRef.current.rotation.x = 0;
        rightArmRef.current.rotation.z = 0;
        // Head nods slowly
        headRef.current.rotation.x = Math.sin(t * 2) * 0.1;
        headRef.current.rotation.y = 0;
        break;

      case "cta": // CELEBRATING / JUMPING
        // Both arms up
        leftArmRef.current.rotation.z = 2.5 + Math.sin(t * 5) * 0.2;
        rightArmRef.current.rotation.z = -2.5 - Math.sin(t * 5) * 0.2;
        // Head spins excitedly
        headRef.current.rotation.y = Math.sin(t * 5) * 0.5;
        // Whole body bounces (handled by lerping Y position if we wanted, but Float does enough)
        break;
        
      default:
        // Reset limbs
        rightArmRef.current.rotation.z = 0;
        leftArmRef.current.rotation.z = 0;
        headRef.current.rotation.x = 0;
    }
  });

  // Skin/Shirt Colors
  const skinColor = "#fca5a5"; // Light pinkish
  const shirtColor = "#171717"; // Black shirt (SDE style)
  const pantsColor = "#2563eb"; // Blue Jeans

  return (
    <group ref={groupRef}>
      {/* HEAD */}
      <Box ref={headRef} args={[0.5, 0.5, 0.5]} position={[0, 0.75, 0]}>
        <meshStandardMaterial color={skinColor} />
        {/* Sunglasses (Black Bar) */}
        <Box args={[0.52, 0.12, 0.1]} position={[0, 0.05, 0.22]}>
          <meshStandardMaterial color="black" roughness={0.2} />
        </Box>
      </Box>

      {/* BODY */}
      <Box args={[0.6, 0.7, 0.3]} position={[0, 0.1, 0]}>
        <meshStandardMaterial color={shirtColor} />
      </Box>

      {/* ARMS (Pivots are tricky, so we approximate positions) */}
      {/* Left Arm */}
      <group position={[-0.45, 0.35, 0]}>
        <Box ref={leftArmRef} args={[0.2, 0.6, 0.2]} position={[0, -0.2, 0]}>
            <meshStandardMaterial color={skinColor} />
            {/* Sleeve */}
            <Box args={[0.22, 0.2, 0.22]} position={[0, 0.2, 0]}>
                <meshStandardMaterial color={shirtColor} />
            </Box>
        </Box>
      </group>

      {/* Right Arm */}
      <group position={[0.45, 0.35, 0]}>
        <Box ref={rightArmRef} args={[0.2, 0.6, 0.2]} position={[0, -0.2, 0]}>
            <meshStandardMaterial color={skinColor} />
             {/* Sleeve */}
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
        <ambientLight intensity={0.7} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        {/* The Character Floating */}
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <VoxelDude activeCardId={activeCardId} />
        </Float>

        <Environment preset="city" />
        <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
      </Canvas>
    </div>
  );
}