'use client';

import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Line, useTexture } from '@react-three/drei';
import * as THREE from 'three';

export interface GlobeDestination {
  id: string;
  slug: string;
  name: string;
  state: string;
  category: string;
  rating?: number;
  budget?: string;
  coverImage?: string;
  hiddenGem?: boolean;
  coordinates?: { lat: number; lng: number };
}

const EARTH_RADIUS = 1.0;

export function latLngToVector3(lat: number, lng: number, radius = EARTH_RADIUS): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

/**
 * Subtle Fresnel atmospheric rim glow around the real Earth.
 */
function AtmosphereHalo() {
  const shader = useMemo(
    () => ({
      uniforms: {
        c: { value: 0.45 },
        p: { value: 4.5 },
        glowColor: { value: new THREE.Color('#38bdf8') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPositionNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPositionNormal = normalize((modelViewMatrix * vec4(position, 1.0)).xyz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float c;
        uniform float p;
        uniform vec3 glowColor;
        varying vec3 vNormal;
        varying vec3 vPositionNormal;
        void main() {
          float intensity = pow(c - dot(vNormal, vec3(0.0, 0.0, 1.0)), p);
          gl_FragColor = vec4(glowColor, 1.0) * clamp(intensity, 0.0, 0.65);
        }
      `,
    }),
    []
  );

  return (
    <mesh scale={[1.075, 1.075, 1.075]}>
      <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
      <shaderMaterial
        args={[shader]}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function RouteArc({
  start,
  end,
  speed = 0.4,
  offset = 0,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed?: number;
  offset?: number;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  const { curve, points } = useMemo(() => {
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const dist = start.distanceTo(end);
    mid.normalize().multiplyScalar(EARTH_RADIUS + Math.min(0.22, dist * 0.3 + 0.04));
    const c = new THREE.QuadraticBezierCurve3(start, mid, end);
    return { curve: c, points: c.getPoints(48) };
  }, [start, end]);

  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const t = (clock.getElapsedTime() * speed + offset) % 1;
    const pos = curve.getPoint(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      <Line
        points={points}
        color="#38bdf8"
        lineWidth={1.1}
        transparent
        opacity={0.5}
      />
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.0085, 8, 8]} />
        <meshBasicMaterial color="#e0f2fe" />
      </mesh>
    </group>
  );
}

function DestinationMarker({
  dest,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: {
  dest: GlobeDestination;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (d: GlobeDestination) => void;
  onHover: (d: GlobeDestination | null) => void;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  const position = useMemo(() => {
    if (!dest.coordinates) return new THREE.Vector3(0, 0, 0);
    return latLngToVector3(dest.coordinates.lat, dest.coordinates.lng, EARTH_RADIUS + 0.01);
  }, [dest.coordinates]);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      const s = isSelected ? 1.5 + Math.sin(clock.getElapsedTime() * 4) * 0.3 : 1;
      ringRef.current.scale.setScalar(s);
    }
  });

  if (!dest.coordinates) return null;

  const color = isSelected ? '#ffffff' : dest.hiddenGem ? '#fbbf24' : '#22d3ee';

  return (
    <group position={position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(dest);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(dest);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          onHover(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[isSelected || isHovered ? 0.015 : 0.0095, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {(isSelected || isHovered) && (
        <mesh ref={ringRef}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshBasicMaterial color={color} transparent opacity={0.32} />
        </mesh>
      )}
    </group>
  );
}

function RealEarthMesh() {
  const cloudsRef = useRef<THREE.Mesh>(null);

  const [dayMap, normalMap, specularMap, cloudsMap] = useTexture([
    '/textures/earth/earth_day.jpg',
    '/textures/earth/earth_normal.jpg',
    '/textures/earth/earth_specular.jpg',
    '/textures/earth/earth_clouds.png',
  ]);

  useFrame((_, delta) => {
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <group>
      {/* Real NASA Satellite Earth */}
      <mesh>
        <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
        <meshPhongMaterial
          map={dayMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(0.85, 0.85)}
          specularMap={specularMap}
          specular={new THREE.Color('#334155')}
          shininess={18}
        />
      </mesh>

      {/* Translucent Cloud Layer */}
      <mesh ref={cloudsRef} scale={[1.012, 1.012, 1.012]}>
        <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
        <meshPhongMaterial
          map={cloudsMap}
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </mesh>

      {/* Atmospheric Horizon Glow */}
      <AtmosphereHalo />
    </group>
  );
}

function EarthScene({
  destinations,
  selectedDest,
  hoveredDest,
  onSelect,
  onHover,
  autoRotate,
}: {
  destinations: GlobeDestination[];
  selectedDest: GlobeDestination | null;
  hoveredDest: GlobeDestination | null;
  onSelect: (d: GlobeDestination) => void;
  onHover: (d: GlobeDestination | null) => void;
  autoRotate: boolean;
}) {
  const routePairs = useMemo(() => {
    const pairs: [string, string][] = [
      ['leh-ladakh', 'spiti-valley'],
      ['jaipur', 'udaipur'],
      ['hampi', 'goa'],
      ['ooty', 'munnar'],
      ['varanasi', 'shillong-cherrapunji'],
      ['mahabalipuram', 'havelock-andaman'],
    ];
    return pairs
      .map(([a, b], idx) => {
        const dA = destinations.find((d) => d.slug === a);
        const dB = destinations.find((d) => d.slug === b);
        if (!dA?.coordinates || !dB?.coordinates) return null;
        return {
          id: `${a}-${b}`,
          start: latLngToVector3(dA.coordinates.lat, dA.coordinates.lng, EARTH_RADIUS + 0.006),
          end: latLngToVector3(dB.coordinates.lat, dB.coordinates.lng, EARTH_RADIUS + 0.006),
          offset: idx * 0.17,
        };
      })
      .filter(Boolean) as { id: string; start: THREE.Vector3; end: THREE.Vector3; offset: number }[];
  }, [destinations]);

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 3, -4]} intensity={2.1} color="#ffffff" />
      <directionalLight position={[-4, -2, 3]} intensity={0.45} color="#38bdf8" />

      <Stars radius={45} depth={30} count={1800} factor={2.5} saturation={0.1} fade speed={0.5} />

      <Suspense fallback={null}>
        <RealEarthMesh />
      </Suspense>

      {routePairs.map((route) => (
        <RouteArc
          key={route.id}
          start={route.start}
          end={route.end}
          offset={route.offset}
        />
      ))}

      {destinations.map((dest) => (
        <DestinationMarker
          key={dest.slug}
          dest={dest}
          isSelected={selectedDest?.slug === dest.slug}
          isHovered={hoveredDest?.slug === dest.slug}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={1.38}
        maxDistance={3.8}
        rotateSpeed={0.55}
        zoomSpeed={0.7}
        autoRotate={autoRotate && !selectedDest}
        autoRotateSpeed={0.35}
      />
    </>
  );
}

export default function GlobeCanvas({
  destinations,
  selectedDest,
  hoveredDest,
  onSelect,
  onHover,
  autoRotate,
}: {
  destinations: GlobeDestination[];
  selectedDest: GlobeDestination | null;
  hoveredDest: GlobeDestination | null;
  onSelect: (d: GlobeDestination) => void;
  onHover: (d: GlobeDestination | null) => void;
  autoRotate: boolean;
}) {
  // Initial camera focused on India (lat ~21°N, lng ~79°E) at orbital distance 2.35
  const indiaCam = useMemo(() => {
    const v = latLngToVector3(21, 79, 2.35);
    return [v.x, v.y, v.z] as [number, number, number];
  }, []);

  return (
    <Canvas
      camera={{ position: indiaCam, fov: 40, near: 0.1, far: 120 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <EarthScene
        destinations={destinations}
        selectedDest={selectedDest}
        hoveredDest={hoveredDest}
        onSelect={onSelect}
        onHover={onHover}
        autoRotate={autoRotate}
      />
    </Canvas>
  );
}
