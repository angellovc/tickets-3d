"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import { Suspense } from "react";
import Ticket3D from "./Ticket3D";

// Kabrones Tour Colombia 2026 - Real Ticket Data
const ticketsData = [
  {
    eventName: "KABRONES TOUR COLOMBIA 2026",
    artistName: "KABRONES!!!",
    subtitle: "EX - MAGO DE OZ",
    date: "Martes, 11 de Marzo 2026",
    time: "8:00 PM",
    venue: "Teatro Universidad de Medellín",
    city: "Medellín, Colombia",
    section: "LUNETA CENTRO",
    row: "H",
    seat: "11",
    price: "COP $201.000",
    ticketNumber: "KBR-MDE-2026-H11",
    purchaseDate: "Dic 07, 2025",
    imageUrl: "/images/concert.jpg",
  },
  {
    eventName: "KABRONES TOUR COLOMBIA 2026",
    artistName: "KABRONES!!!",
    subtitle: "EX - MAGO DE OZ",
    date: "Martes, 11 de Marzo 2026",
    time: "8:00 PM",
    venue: "Teatro Universidad de Medellín",
    city: "Medellín, Colombia",
    section: "LUNETA CENTRO",
    row: "H",
    seat: "12",
    price: "COP $201.000",
    ticketNumber: "KBR-MDE-2026-H12",
    purchaseDate: "Dic 07, 2025",
    imageUrl: "/images/concert.jpg",
  },
];

function LoadingFallback() {
  return null;
}

export default function TicketScene() {
  return (
    <div className="w-full h-screen">
      <Canvas
        camera={{ position: [0, 0, 14], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#050510"]} />
        
        {/* Strong ambient light for base visibility from all angles */}
        <ambientLight intensity={1.5} />
        
        {/* Hemisphere light for omnidirectional soft lighting */}
        <hemisphereLight
          color="#ffffff"
          groundColor="#1a1a2e"
          intensity={1.0}
        />
        
        {/* === FRONT/BACK KEY LIGHTS === */}
        {/* Main key light - front */}
        <directionalLight
          position={[5, 5, 10]}
          intensity={1.5}
          color="#ffffff"
        />
        
        {/* Back key light - ensures visibility when rotated */}
        <directionalLight
          position={[-5, -5, -10]}
          intensity={1.2}
          color="#ffffff"
        />
        
        {/* === TOP/BOTTOM LIGHTS for X-axis rotation visibility === */}
        {/* Top light */}
        <directionalLight
          position={[0, 10, 0]}
          intensity={1.0}
          color="#ffffff"
        />
        
        {/* Bottom light */}
        <directionalLight
          position={[0, -10, 0]}
          intensity={0.8}
          color="#ffffff"
        />
        
        {/* === LEFT/RIGHT LIGHTS for Y-axis rotation visibility === */}
        {/* Left light */}
        <directionalLight
          position={[-10, 0, 0]}
          intensity={0.8}
          color="#ffffff"
        />
        
        {/* Right light */}
        <directionalLight
          position={[10, 0, 0]}
          intensity={0.8}
          color="#ffffff"
        />
        
        {/* === FILL LIGHTS with color accents === */}
        {/* Fill light from left - warm gold tint */}
        <pointLight
          position={[-8, 3, 5]}
          intensity={1.0}
          color="#d4af37"
        />
        
        {/* Fill light from right back */}
        <pointLight
          position={[8, -3, -5]}
          intensity={0.8}
          color="#d4af37"
        />
        
        {/* Accent light from right - pink/magenta */}
        <pointLight
          position={[8, -2, 5]}
          intensity={0.8}
          color="#e91e63"
        />
        
        {/* Accent light from left back */}
        <pointLight
          position={[-8, 2, -5]}
          intensity={0.6}
          color="#e91e63"
        />
        
        {/* === CORNER LIGHTS for diagonal visibility === */}
        {/* Front-top-left */}
        <pointLight
          position={[-6, 6, 6]}
          intensity={0.5}
          color="#ffffff"
        />
        
        {/* Front-top-right */}
        <pointLight
          position={[6, 6, 6]}
          intensity={0.5}
          color="#ffffff"
        />
        
        {/* Back-bottom-left */}
        <pointLight
          position={[-6, -6, -6]}
          intensity={0.5}
          color="#ffffff"
        />
        
        {/* Back-bottom-right */}
        <pointLight
          position={[6, -6, -6]}
          intensity={0.5}
          color="#ffffff"
        />
        
        {/* Back rim light */}
        <pointLight
          position={[0, 0, -8]}
          intensity={0.8}
          color="#9c27b0"
        />
        
        {/* Front rim light */}
        <pointLight
          position={[0, 0, 8]}
          intensity={0.7}
          color="#9c27b0"
        />

        {/* Stars background */}
        <Stars
          radius={100}
          depth={50}
          count={3000}
          factor={4}
          saturation={0.3}
          fade
          speed={0.5}
        />

        <Suspense fallback={<LoadingFallback />}>
          {/* Ticket 1 - Upper left */}
          <Float
            speed={2.5}
            rotationIntensity={0.15}
            floatIntensity={0.4}
          >
            <Ticket3D
              data={ticketsData[0]}
              position={[-2.5, 1.5, 0]}
              rotation={[0, 0.2, 0]}
            />
          </Float>

          {/* Ticket 2 - Lower right */}
          <Float
            speed={2.8}
            rotationIntensity={0.12}
            floatIntensity={0.45}
          >
            <Ticket3D
              data={ticketsData[1]}
              position={[2.5, -1.5, 1]}
              rotation={[0, -0.15, 0]}
            />
          </Float>
        </Suspense>

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={8}
          maxDistance={30}
          autoRotate
          autoRotateSpeed={1.0}
          maxPolarAngle={Math.PI * 0.65}
          minPolarAngle={Math.PI * 0.35}
        />
      </Canvas>
    </div>
  );
}
