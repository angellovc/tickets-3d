"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

interface TicketData {
  eventName: string;
  artistName: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  section: string;
  row: string;
  seat: string;
  price: string;
  ticketNumber: string;
  purchaseDate: string;
  imageUrl: string;
}

interface Ticket3DProps {
  data: TicketData;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function Ticket3D({ data, position = [0, 0, 0], rotation = [0, 0, 0] }: Ticket3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const textGroupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  
  // Load concert image texture
  const concertTexture = useLoader(THREE.TextureLoader, data.imageUrl);
  
  // Ticket dimensions - slightly larger to accommodate image
  const width = 7;
  const height = 3.2;
  const depth = 0.06;
  
  // Image dimensions - increased for better visibility
  const imageWidth = 2.4;
  const imageHeight = 2.4;

  // Create gradient texture for ticket background
  const gradientTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d")!;
    
    // Dark gradient background with slight purple tint
    const gradient = ctx.createLinearGradient(0, 0, 512, 256);
    gradient.addColorStop(0, "#12121f");
    gradient.addColorStop(0.5, "#1a1a2e");
    gradient.addColorStop(1, "#0f0f1a");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 256);
    
    // Add some texture/noise
    for (let i = 0; i < 2000; i++) {
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.02})`;
      ctx.fillRect(Math.random() * 512, Math.random() * 256, 1, 1);
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      // Floating animation - increased speed
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.15;
      
      // Gentle rotation when hovered
      const targetRotY = hovered ? rotation[1] + 0.15 : rotation[1];
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.05
      );
      
      // #region agent log
      // Log every 2 seconds to avoid flooding
      if (Math.floor(state.clock.elapsedTime * 10) % 20 === 0) {
        const groupRot = groupRef.current.rotation;
        const camPos = state.camera.position;
        const ticketPos = groupRef.current.position;
        // Calculate camera direction relative to ticket
        const toCam = new THREE.Vector3(camPos.x - ticketPos.x, camPos.y - ticketPos.y, camPos.z - ticketPos.z).normalize();
        const ticketNormal = new THREE.Vector3(0, 0, 1).applyQuaternion(groupRef.current.quaternion);
        const dotProduct = toCam.dot(ticketNormal);
        const viewingFront = dotProduct > 0;
        fetch('http://127.0.0.1:7242/ingest/fadef27c-4f05-4bb7-84f2-a00413390db7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Ticket3D.tsx:useFrame',message:'Camera-ticket visibility',data:{dotProduct: dotProduct.toFixed(3), viewingFront, groupRotY: groupRot.y.toFixed(3), camPosZ: camPos.z.toFixed(2), textZFront: (depth / 2 + 0.08).toFixed(3), overlayZ: (depth / 2 + 0.03).toFixed(3)},timestamp:Date.now(),sessionId:'debug-session',hypothesisId:'H1-H4'})}).catch(()=>{});
      }
      // #endregion
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Gold border/frame - outer - using emissive for always-visible */}
      <RoundedBox
        args={[width + 0.1, height + 0.1, depth]}
        radius={0.1}
        smoothness={4}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color="#d4af37"
          emissive="#d4af37"
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
          side={THREE.DoubleSide}
        />
      </RoundedBox>

      {/* Main ticket body - using emissive for always-visible */}
      <RoundedBox
        args={[width, height, depth + 0.01]}
        radius={0.08}
        smoothness={4}
      >
        <meshStandardMaterial
          map={gradientTexture}
          emissive="#1a1a2e"
          emissiveIntensity={0.5}
          metalness={0.1}
          roughness={0.4}
          side={THREE.DoubleSide}
        />
      </RoundedBox>

      {/* Concert Image - Front side only */}
      <mesh position={[-width / 2 + imageWidth / 2 + 0.25, 0.15, depth / 2 + 0.04]}>
        <planeGeometry args={[imageWidth, imageHeight]} />
        <meshBasicMaterial map={concertTexture} side={THREE.FrontSide} />
      </mesh>
      {/* Image border - behind the image, front side only */}
      <mesh position={[-width / 2 + imageWidth / 2 + 0.25, 0.15, depth / 2 + 0.02]}>
        <planeGeometry args={[imageWidth + 0.08, imageHeight + 0.08]} />
        <meshBasicMaterial color="#d4af37" side={THREE.FrontSide} />
      </mesh>

      {/* Decorative elements - front side only */}
      {/* Top decorative gold line */}
      <mesh position={[0.5, height / 2 - 0.2, depth / 2 + 0.015]}>
        <planeGeometry args={[width - 2.5, 0.015]} />
        <meshBasicMaterial color="#d4af37" side={THREE.FrontSide} />
      </mesh>

      {/* Bottom decorative gold line */}
      <mesh position={[0, -height / 2 + 0.2, depth / 2 + 0.015]}>
        <planeGeometry args={[width - 0.5, 0.015]} />
        <meshBasicMaterial color="#d4af37" side={THREE.FrontSide} />
      </mesh>

      {/* Stub separator lines */}
      <mesh position={[width / 2 - 1.3, 0, depth / 2 + 0.015]}>
        <planeGeometry args={[0.01, height - 0.4]} />
        <meshBasicMaterial color="#d4af37" opacity={0.6} transparent side={THREE.FrontSide} />
      </mesh>

      {/* Perforation dots - front side only */}
      {[...Array(16)].map((_, i) => (
        <group key={`perf-${i}`}>
          <mesh position={[width / 2 - 1.3, -height / 2 + 0.3 + i * 0.17, depth / 2 + 0.018]}>
            <circleGeometry args={[0.025, 16]} />
            <meshBasicMaterial color="#d4af37" opacity={0.4} transparent side={THREE.FrontSide} />
          </mesh>
        </group>
      ))}

      {/* Barcode area - increased z-offset */}
      <mesh position={[0.3, -height / 2 + 0.55, depth / 2 + 0.02]}>
        <planeGeometry args={[1.6, 0.4]} />
        <meshBasicMaterial color="#fff" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.3, -height / 2 + 0.55, -depth / 2 - 0.02]}>
        <planeGeometry args={[1.6, 0.4]} />
        <meshBasicMaterial color="#fff" side={THREE.DoubleSide} />
      </mesh>
      
      {/* Barcode lines - further in front of barcode area */}
      {[...Array(30)].map((_, i) => {
        const barWidth = 0.012 + (i * 7 % 3) * 0.008;
        return (
          <group key={`bar-${i}`}>
            <mesh position={[0.3 - 0.75 + i * 0.05, -height / 2 + 0.55, depth / 2 + 0.025]}>
              <planeGeometry args={[barWidth, 0.28]} />
              <meshBasicMaterial color="#000" side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0.3 - 0.75 + i * 0.05, -height / 2 + 0.55, -depth / 2 - 0.025]}>
              <planeGeometry args={[barWidth, 0.28]} />
              <meshBasicMaterial color="#000" side={THREE.DoubleSide} />
            </mesh>
          </group>
        );
      })}

      {/* Holographic shine overlay - positioned BEHIND text now */}
      {/* #region agent log */}
      {(() => { fetch('http://127.0.0.1:7242/ingest/fadef27c-4f05-4bb7-84f2-a00413390db7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Ticket3D.tsx:overlay',message:'Overlay z-positions',data:{frontOverlayZ: depth / 2 + 0.03, backOverlayZ: -depth / 2 - 0.03, textFrontZ: depth / 2 + 0.05, textBackZ: -depth / 2 - 0.05, depth: depth},timestamp:Date.now(),sessionId:'debug-session',hypothesisId:'H1'})}).catch(()=>{}); return null; })()}
      {/* #endregion */}
      <mesh position={[0, 0, depth / 2 + 0.03]} renderOrder={1}>
        <planeGeometry args={[width - 0.15, height - 0.15]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={hovered ? 0.08 : 0.015}
          side={THREE.FrontSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0, -depth / 2 - 0.03]} renderOrder={1}>
        <planeGeometry args={[width - 0.15, height - 0.15]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={hovered ? 0.08 : 0.015}
          side={THREE.FrontSide}
          depthWrite={false}
        />
      </mesh>

      {/* TEXT GROUP - Fixed to ticket surface (no Billboard) */}
      {/* #region agent log */}
      {(() => { fetch('http://127.0.0.1:7242/ingest/fadef27c-4f05-4bb7-84f2-a00413390db7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Ticket3D.tsx:render',message:'Text group render positions',data:{frontTextZ: depth / 2 + 0.08, backTextZ: -depth / 2 - 0.08, overlayZ: depth / 2 + 0.03, renderOrder: 10},timestamp:Date.now(),sessionId:'debug-session',runId:'text-fix',hypothesisId:'H1-H2'})}).catch(()=>{}); return null; })()}
      {/* #endregion */}
      <group ref={textGroupRef} renderOrder={10}>
        {/* FRONT SIDE TEXT - positioned further in front to avoid z-fighting with overlays */}
        {/* Using meshBasicMaterial for all text to ensure visibility from any angle */}
        <group position={[0, 0, depth / 2 + 0.08]}>
          {/* Artist Name - Main title */}
          <Text
            position={[-0.6, height / 2 - 0.5, 0]}
            fontSize={0.36}
            anchorX="left"
            anchorY="middle"
            fontWeight={700}
            renderOrder={10}
          >
            {data.artistName}
            <meshBasicMaterial color="#00ff88" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Subtitle - EX - MAGO DE OZ */}
          <Text
            position={[-0.6, height / 2 - 0.85, 0]}
            fontSize={0.15}
            anchorX="left"
            anchorY="middle"
            letterSpacing={0.1}
            renderOrder={10}
          >
            {data.subtitle}
            <meshBasicMaterial color="#d4af37" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Event Name */}
          <Text
            position={[-0.6, height / 2 - 1.08, 0]}
            fontSize={0.11}
            anchorX="left"
            anchorY="middle"
            letterSpacing={0.04}
            renderOrder={10}
          >
            {data.eventName}
            <meshBasicMaterial color="#888888" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Venue */}
          <Text
            position={[-0.6, -0.1, 0]}
            fontSize={0.12}
            anchorX="left"
            anchorY="middle"
            renderOrder={10}
          >
            {data.venue}
            <meshBasicMaterial color="#e91e63" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* City */}
          <Text
            position={[-0.6, -0.3, 0]}
            fontSize={0.1}
            anchorX="left"
            anchorY="middle"
            renderOrder={10}
          >
            {data.city}
            <meshBasicMaterial color="#9c27b0" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Date label */}
          <Text
            position={[2.0, -0.1, 0]}
            fontSize={0.08}
            anchorX="left"
            anchorY="middle"
            letterSpacing={0.03}
            renderOrder={10}
          >
            FECHA
            <meshBasicMaterial color="#666666" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Date value */}
          <Text
            position={[2.0, -0.28, 0]}
            fontSize={0.09}
            anchorX="left"
            anchorY="middle"
            renderOrder={10}
          >
            {data.date}
            <meshBasicMaterial color="#ffffff" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Time */}
          <Text
            position={[2.0, -0.46, 0]}
            fontSize={0.1}
            anchorX="left"
            anchorY="middle"
            renderOrder={10}
          >
            {data.time}
            <meshBasicMaterial color="#aaaaaa" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Price */}
          <Text
            position={[2.0, -0.64, 0]}
            fontSize={0.11}
            anchorX="left"
            anchorY="middle"
            fontWeight={600}
            renderOrder={10}
          >
            {data.price}
            <meshBasicMaterial color="#00ff88" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* STUB SECTION */}
          
          {/* Section label */}
          <Text
            position={[width / 2 - 0.65, height / 2 - 0.45, 0]}
            fontSize={0.08}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.03}
            renderOrder={10}
          >
            SECCIÓN
            <meshBasicMaterial color="#888888" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          <Text
            position={[width / 2 - 0.65, height / 2 - 0.68, 0]}
            fontSize={0.12}
            anchorX="center"
            anchorY="middle"
            fontWeight={700}
            renderOrder={10}
          >
            {data.section}
            <meshBasicMaterial color="#d4af37" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Row label */}
          <Text
            position={[width / 2 - 0.65, 0.12, 0]}
            fontSize={0.08}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.03}
            renderOrder={10}
          >
            FILA
            <meshBasicMaterial color="#888888" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          <Text
            position={[width / 2 - 0.65, -0.1, 0]}
            fontSize={0.24}
            anchorX="center"
            anchorY="middle"
            fontWeight={700}
            renderOrder={10}
          >
            {data.row}
            <meshBasicMaterial color="#ffffff" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Seat label */}
          <Text
            position={[width / 2 - 0.65, -height / 2 + 0.88, 0]}
            fontSize={0.08}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.03}
            renderOrder={10}
          >
            ASIENTO
            <meshBasicMaterial color="#888888" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          <Text
            position={[width / 2 - 0.65, -height / 2 + 0.6, 0]}
            fontSize={0.24}
            anchorX="center"
            anchorY="middle"
            fontWeight={700}
            renderOrder={10}
          >
            {data.seat}
            <meshBasicMaterial color="#ffffff" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Ticket number */}
          <Text
            position={[0.5, -height / 2 + 0.28, 0]}
            fontSize={0.07}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.02}
            renderOrder={10}
          >
            {data.ticketNumber}
            <meshBasicMaterial color="#666666" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>

          {/* Purchase date */}
          <Text
            position={[-width / 2 + 1.4, -height / 2 + 0.42, 0]}
            fontSize={0.07}
            anchorX="center"
            anchorY="middle"
            renderOrder={10}
          >
            Comprado: {data.purchaseDate}
            <meshBasicMaterial color="#555555" toneMapped={false} side={THREE.FrontSide} depthWrite={false} />
          </Text>
        </group>

        {/* BACK SIDE TEXT - positioned further behind surface, rotated 180° */}
        {/* Using meshBasicMaterial for all text to ensure visibility from any angle */}
        <group position={[0, 0, -depth / 2 - 0.08]} rotation={[0, Math.PI, 0]}>
          {/* Artist Name - Main title */}
          <Text
            position={[0.8, height / 2 - 0.5, 0]}
            fontSize={0.32}
            anchorX="center"
            anchorY="middle"
            fontWeight={700}
          >
            {data.artistName}
            <meshBasicMaterial color="#00ff88" toneMapped={false} />
          </Text>

          {/* Subtitle */}
          <Text
            position={[0.8, height / 2 - 0.8, 0]}
            fontSize={0.14}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.1}
          >
            {data.subtitle}
            <meshBasicMaterial color="#d4af37" toneMapped={false} />
          </Text>

          {/* Event Name */}
          <Text
            position={[0.8, height / 2 - 1.05, 0]}
            fontSize={0.1}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.04}
          >
            {data.eventName}
            <meshBasicMaterial color="#888888" toneMapped={false} />
          </Text>

          {/* Venue */}
          <Text
            position={[0.8, -0.1, 0]}
            fontSize={0.12}
            anchorX="center"
            anchorY="middle"
          >
            {data.venue}
            <meshBasicMaterial color="#e91e63" toneMapped={false} />
          </Text>

          {/* City */}
          <Text
            position={[0.8, -0.32, 0]}
            fontSize={0.1}
            anchorX="center"
            anchorY="middle"
          >
            {data.city}
            <meshBasicMaterial color="#9c27b0" toneMapped={false} />
          </Text>

          {/* Date label */}
          <Text
            position={[2.0, -0.1, 0]}
            fontSize={0.07}
            anchorX="left"
            anchorY="middle"
            letterSpacing={0.03}
          >
            FECHA
            <meshBasicMaterial color="#666666" toneMapped={false} />
          </Text>

          {/* Date value */}
          <Text
            position={[2.0, -0.28, 0]}
            fontSize={0.1}
            anchorX="left"
            anchorY="middle"
          >
            {data.date}
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </Text>

          {/* Time */}
          <Text
            position={[2.0, -0.46, 0]}
            fontSize={0.09}
            anchorX="left"
            anchorY="middle"
          >
            {data.time}
            <meshBasicMaterial color="#aaaaaa" toneMapped={false} />
          </Text>

          {/* Price */}
          <Text
            position={[2.0, -0.68, 0]}
            fontSize={0.1}
            anchorX="left"
            anchorY="middle"
            fontWeight={600}
          >
            {data.price}
            <meshBasicMaterial color="#00ff88" toneMapped={false} />
          </Text>

          {/* Section label */}
          <Text
            position={[width / 2 - 0.65, height / 2 - 0.45, 0]}
            fontSize={0.07}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.03}
          >
            SECCIÓN
            <meshBasicMaterial color="#888888" toneMapped={false} />
          </Text>

          <Text
            position={[width / 2 - 0.65, height / 2 - 0.68, 0]}
            fontSize={0.11}
            anchorX="center"
            anchorY="middle"
            fontWeight={700}
          >
            {data.section}
            <meshBasicMaterial color="#d4af37" toneMapped={false} />
          </Text>

          {/* Row label */}
          <Text
            position={[width / 2 - 0.65, 0.1, 0]}
            fontSize={0.07}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.03}
          >
            FILA
            <meshBasicMaterial color="#888888" toneMapped={false} />
          </Text>

          <Text
            position={[width / 2 - 0.65, -0.1, 0]}
            fontSize={0.22}
            anchorX="center"
            anchorY="middle"
            fontWeight={700}
          >
            {data.row}
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </Text>

          {/* Seat label */}
          <Text
            position={[width / 2 - 0.65, -height / 2 + 0.85, 0]}
            fontSize={0.07}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.03}
          >
            ASIENTO
            <meshBasicMaterial color="#888888" toneMapped={false} />
          </Text>

          <Text
            position={[width / 2 - 0.65, -height / 2 + 0.6, 0]}
            fontSize={0.22}
            anchorX="center"
            anchorY="middle"
            fontWeight={700}
          >
            {data.seat}
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </Text>

          {/* Ticket number */}
          <Text
            position={[0.3, -height / 2 + 0.28, 0]}
            fontSize={0.065}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.02}
          >
            {data.ticketNumber}
            <meshBasicMaterial color="#666666" toneMapped={false} />
          </Text>

          {/* Purchase date */}
          <Text
            position={[-width / 2 + 1.15, -height / 2 + 0.42, 0]}
            fontSize={0.06}
            anchorX="center"
            anchorY="middle"
          >
            Comprado: {data.purchaseDate}
            <meshBasicMaterial color="#555555" toneMapped={false} />
          </Text>
        </group>
      </group>
    </group>
  );
}
