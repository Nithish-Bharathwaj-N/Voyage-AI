'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Line } from '@react-three/drei';
import * as THREE from 'three';

export type Scene3DType = 'compass' | 'terrain' | 'pass' | 'constellation';

/**
 * 1. 3D Astrolabe / Gyroscope Compass (Explore & AI Planner)
 */
function CompassModel() {
  const outerRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const needle = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (outerRing.current) {
      outerRing.current.rotation.x = Math.sin(t * 0.5) * 0.35;
      outerRing.current.rotation.y = t * 0.35;
    }
    if (innerRing.current) {
      innerRing.current.rotation.y = -t * 0.55;
      innerRing.current.rotation.z = Math.cos(t * 0.4) * 0.4;
    }
    if (needle.current) {
      needle.current.rotation.y = Math.sin(t * 0.8) * 0.45 + t * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group scale={1.15}>
        {/* Outer Gold Gimbal */}
        <mesh ref={outerRing}>
          <torusGeometry args={[0.92, 0.032, 20, 64]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Inner Cyan Gimbal */}
        <mesh ref={innerRing}>
          <torusGeometry args={[0.72, 0.025, 20, 64]} />
          <meshStandardMaterial color="#22d3ee" metalness={0.8} roughness={0.18} emissive="#06b6d4" emissiveIntensity={0.3} />
        </mesh>

        {/* Core Sphere */}
        <mesh>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#0ea5e9" metalness={0.9} roughness={0.1} emissive="#22d3ee" emissiveIntensity={0.45} />
        </mesh>

        {/* Compass Needle */}
        <group ref={needle}>
          <mesh position={[0, 0.36, 0]}>
            <coneGeometry args={[0.075, 0.42, 4]} />
            <meshStandardMaterial color="#22d3ee" metalness={0.7} roughness={0.2} emissive="#22d3ee" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0, -0.36, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.075, 0.42, 4]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.75} roughness={0.25} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

/**
 * 2. 3D Topographic Terrain & Altitude Beacons (Stats & History)
 */
function TerrainModel() {
  const groupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(2.2, 2.2, 22, 22);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const peak1 = Math.exp(-((x - 0.3) ** 2 + (y - 0.2) ** 2) * 2.4) * 0.65;
      const peak2 = Math.exp(-((x + 0.45) ** 2 + (y + 0.3) ** 2) * 3.2) * 0.45;
      const ridge = Math.sin(x * 3.5) * Math.cos(y * 3.5) * 0.12;
      pos.setZ(i, peak1 + peak2 + ridge);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = clock.getElapsedTime() * 0.18;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.3}>
      <group rotation={[-Math.PI / 2.6, 0, 0]} position={[0, -0.15, 0]}>
        <group ref={groupRef}>
          <mesh geometry={geometry}>
            <meshStandardMaterial
              color="#0891b2"
              wireframe
              emissive="#22d3ee"
              emissiveIntensity={0.35}
            />
          </mesh>
          {/* Summit Beacon */}
          <mesh position={[0.3, 0.2, 0.72]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.9} />
          </mesh>
          <mesh position={[-0.45, -0.3, 0.52]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.9} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

/**
 * 3. 3D Crystal Travel Gem / Holographic Pass (Trips & Reservations)
 */
function PassModel() {
  const crystalRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * 0.5;
      crystalRef.current.rotation.z = Math.sin(t * 0.6) * 0.12;
    }
    if (haloRef.current) {
      haloRef.current.rotation.x = Math.PI / 2.3;
      haloRef.current.rotation.z = -t * 0.4;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.5}>
      <group>
        <mesh ref={crystalRef}>
          <icosahedronGeometry args={[0.68, 0]} />
          <meshPhysicalMaterial
            color="#06b6d4"
            metalness={0.25}
            roughness={0.1}
            transmission={0.55}
            thickness={0.8}
            emissive="#0891b2"
            emissiveIntensity={0.35}
          />
        </mesh>
        <mesh ref={haloRef}>
          <torusGeometry args={[0.98, 0.025, 16, 64]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * 4. 3D Connected Travel Constellation (Groups & Collections)
 */
function ConstellationModel() {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 8; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 8);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      pts.push(
        new THREE.Vector3(
          0.82 * Math.sin(phi) * Math.cos(theta),
          0.82 * Math.sin(phi) * Math.sin(theta),
          0.82 * Math.cos(phi)
        )
      );
    }
    return pts;
  }, []);

  const edges = useMemo(() => {
    const pairs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < nodes.length; i++) {
      pairs.push([nodes[i], nodes[(i + 1) % nodes.length]]);
      pairs.push([nodes[i], nodes[(i + 3) % nodes.length]]);
    }
    return pairs;
  }, [nodes]);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.25;
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.4}>
      <group ref={groupRef}>
        {edges.map(([a, b], i) => (
          <Line key={i} points={[a, b]} color="#22d3ee" lineWidth={1.2} transparent opacity={0.45} />
        ))}
        {nodes.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[i % 2 === 0 ? 0.085 : 0.065, 16, 16]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#fbbf24' : '#22d3ee'}
              emissive={i % 3 === 0 ? '#fbbf24' : '#22d3ee'}
              emissiveIntensity={0.65}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function SceneCanvas({ type }: { type: Scene3DType }) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 2.7], fov: 40 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 3]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-3, -2, 2]} intensity={0.9} color="#22d3ee" />

      {type === 'compass' && <CompassModel />}
      {type === 'terrain' && <TerrainModel />}
      {type === 'pass' && <PassModel />}
      {type === 'constellation' && <ConstellationModel />}

      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
    </Canvas>
  );
}

const DynamicSceneCanvas = dynamic(() => Promise.resolve(SceneCanvas), { ssr: false });

export function Spatial3DWidget({
  type,
  className = 'w-28 h-28 sm:w-36 sm:h-36',
}: {
  type: Scene3DType;
  className?: string;
}) {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      if (!c.getContext('webgl') && !c.getContext('experimental-webgl')) {
        setSupported(false);
      }
    } catch {
      setSupported(false);
    }
  }, []);

  if (!supported) return null;

  return (
    <div className={`relative shrink-0 cursor-grab active:cursor-grabbing ${className}`} title="Drag to rotate 3D model">
      <DynamicSceneCanvas type={type} />
    </div>
  );
}
