"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function DigitalGlobeMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  // Deterministic Fibonacci sphere points for global network nodes
  const { nodePositions, connectionPositions } = useMemo(() => {
    const count = 220;
    const radius = 1.62;
    const pts: THREE.Vector3[] = [];
    const positions = new Float32Array(count * 3);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      const vx = x * radius;
      const vy = y * radius;
      const vz = z * radius;
      pts.push(new THREE.Vector3(vx, vy, vz));
      positions[i * 3] = vx;
      positions[i * 3 + 1] = vy;
      positions[i * 3 + 2] = vz;
    }

    // Connect nearby nodes to create a crisp digital mesh
    const lineCoords: number[] = [];
    const maxDist = 0.52;
    for (let i = 0; i < pts.length; i++) {
      let links = 0;
      for (let j = i + 1; j < pts.length && links < 3; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          lineCoords.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z
          );
          links++;
        }
      }
    }

    return {
      nodePositions: positions,
      connectionPositions: new Float32Array(lineCoords),
    };
  }, []);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += clampedDelta * 0.16;
      const targetX = state.pointer.y * 0.18;
      const targetZ = -state.pointer.x * 0.1;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04;
      groupRef.current.rotation.z += (targetZ - groupRef.current.rotation.z) * 0.04;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += clampedDelta * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= clampedDelta * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core midnight navy sphere */}
      <mesh>
        <sphereGeometry args={[1.55, 36, 36]} />
        <meshStandardMaterial
          color="#06162D"
          emissive="#0B2A52"
          emissiveIntensity={0.45}
          roughness={0.45}
          metalness={0.5}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Subtle wireframe latitude/longitude shell */}
      <mesh>
        <sphereGeometry args={[1.6, 22, 16]} />
        <meshBasicMaterial
          color="#168BFF"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Connected network arcs */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[connectionPositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#00D9FF" transparent opacity={0.38} />
      </lineSegments>

      {/* Glowing nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#8EDBFF"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>

      {/* Outer orbital rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[2.1, 0.008, 12, 96]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.55} />
      </mesh>

      <mesh ref={ringBRef} rotation={[1.2, -0.5, 0.4]}>
        <torusGeometry args={[2.38, 0.006, 12, 96]} />
        <meshBasicMaterial color="#8EDBFF" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

interface HeroGlobe3DProps {
  onContextLost?: () => void;
}

export default function HeroGlobe3D({ onContextLost }: HeroGlobe3DProps) {
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const el = canvasElRef.current;
    if (!el || !onContextLost) return;
    const handleLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    el.addEventListener("webglcontextlost", handleLost);
    return () => {
      el.removeEventListener("webglcontextlost", handleLost);
    };
  }, [onContextLost]);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 44 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: false,
      }}
      onCreated={({ gl }) => {
        canvasElRef.current = gl.domElement;
        if (onContextLost) {
          gl.domElement.addEventListener(
            "webglcontextlost",
            (e) => {
              e.preventDefault();
              onContextLost();
            },
            { once: true }
          );
        }
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} color="#8EDBFF" />
      <directionalLight position={[5, 4, 5]} intensity={1.8} color="#00D9FF" />
      <pointLight position={[-4, -3, 3]} intensity={1.4} color="#168BFF" />
      <DigitalGlobeMesh />
    </Canvas>
  );
}
