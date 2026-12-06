"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Line, RoundedBox, Trail } from "@react-three/drei";

const INK = "#1c1a17";
const INK_SOFT = "#3a362f";
const PAPER = "#f6f3ee";

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[3, 4.5, 3]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
      >
        <orthographicCamera attach="shadow-camera" args={[-3, 3, 3, -3, 0.1, 12]} />
      </directionalLight>
      <directionalLight position={[-3, 1.5, -2]} intensity={0.35} color="#8aa0b8" />
      <pointLight position={[0, 1.2, 2.5]} intensity={0.4} color="#ffffff" />
    </>
  );
}

function Stage({
  children,
  cameraPosition = [0, 1.4, 5.2],
  fov = 32,
}: {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: cameraPosition, fov }}
      className="w-full h-full"
      style={{ width: "100%", height: "100%" }}
    >
      <SceneLights />
      {children}
      <ContactShadows position={[0, -0.92, 0]} opacity={0.35} blur={2.2} far={2.5} scale={6} />
    </Canvas>
  );
}

function AINodes() {
  const ringRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  const nodes = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        return { angle, offset: i * 0.6 };
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) ringRef.current.rotation.y = t * 0.35;
    if (coreRef.current) {
      const s = 1 + Math.sin(t * 1.8) * 0.06;
      coreRef.current.scale.setScalar(s);
    }
    if (haloRef.current) {
      const m = haloRef.current.material as THREE.MeshBasicMaterial;
      const p = (t * 0.6) % 1;
      haloRef.current.scale.setScalar(0.55 + p * 1.3);
      m.opacity = 0.35 * (1 - p);
    }
  });

  return (
    <group rotation={[0.35, 0, 0]} position={[0, -0.15, 0]}>
      <mesh ref={coreRef} castShadow>
        <icosahedronGeometry args={[0.46, 1]} />
        <meshPhysicalMaterial
          color={INK}
          roughness={0.3}
          metalness={0.2}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
          emissive={INK}
          emissiveIntensity={0.08}
        />
      </mesh>
      <mesh ref={haloRef}>
        <ringGeometry args={[0.46, 0.5, 48]} />
        <meshBasicMaterial color={INK} transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>

      <group ref={ringRef}>
        {nodes.map((n, i) => {
          const radius = 1.25;
          const x = Math.cos(n.angle) * radius;
          const z = Math.sin(n.angle) * radius;
          return (
            <OrbitNode key={i} x={x} z={z} offset={n.offset} />
          );
        })}
      </group>
    </group>
  );
}

function OrbitNode({ x, z, offset }: { x: number; z: number; offset: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime + offset;
    if (meshRef.current) {
      const s = 1 + Math.sin(t * 2) * 0.18;
      meshRef.current.scale.setScalar(s);
      meshRef.current.position.y = Math.sin(t * 1.3) * 0.06;
    }
  });

  return (
    <group position={[x, 0, z]}>
      <Line
        points={[
          [0, 0, 0],
          [-x, 0, -z],
        ]}
        color={INK_SOFT}
        transparent
        opacity={0.45}
        lineWidth={1}
      />
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshPhysicalMaterial color={INK} roughness={0.25} metalness={0.3} clearcoat={0.7} />
      </mesh>
    </group>
  );
}

export function AIVisual3D() {
  return (
    <Stage>
      <AINodes />
    </Stage>
  );
}

function AvatarCard({ x }: { x: number }) {
  const avatarRef = useRef<THREE.Mesh>(null);
  const tiltSign = x < 0 ? 1 : -1;

  useFrame((state) => {
    const t = state.clock.elapsedTime + (x < 0 ? 0 : 1.4);
    if (avatarRef.current) {
      avatarRef.current.scale.setScalar(1 + Math.sin(t * 1.1) * 0.03);
    }
  });

  return (
    <group position={[x, 0, 0]} rotation={[0, tiltSign * 0.22, 0]}>
      <RoundedBox args={[1.05, 1.2, 0.14]} radius={0.1} smoothness={4} castShadow receiveShadow>
        <meshPhysicalMaterial color={PAPER} roughness={0.55} metalness={0.05} clearcoat={0.2} />
      </RoundedBox>
      <mesh position={[0, 0.3, 0.1]}>
        <boxGeometry args={[0.6, 0.06, 0.02]} />
        <meshStandardMaterial color={INK} roughness={0.6} opacity={0.5} transparent />
      </mesh>
      <mesh position={[0, 0.1, 0.1]}>
        <boxGeometry args={[0.42, 0.06, 0.02]} />
        <meshStandardMaterial color={INK} roughness={0.6} opacity={0.5} transparent />
      </mesh>
      <mesh ref={avatarRef} position={[0, 0.85, 0.12]} castShadow>
        <sphereGeometry args={[0.24, 32, 32]} />
        <meshPhysicalMaterial color={INK} roughness={0.3} metalness={0.25} clearcoat={0.6} />
      </mesh>
    </group>
  );
}

function SyncPacket() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const cycle = 3.2;
    const t = (state.clock.elapsedTime % cycle) / cycle;
    const leg = t < 0.5 ? t / 0.5 : (t - 0.5) / 0.5;
    const dir = t < 0.5 ? 1 : -1;
    const eased = leg < 0.5 ? 4 * leg * leg * leg : 1 - Math.pow(-2 * leg + 2, 3) / 2;
    const from = -0.75 * dir;
    const to = 0.75 * dir;
    const x = from + (to - from) * eased;
    const arc = Math.sin(eased * Math.PI) * 0.35;
    if (ref.current) {
      ref.current.position.set(x, 0.3 + arc, 0.2);
      const fadeIn = Math.min(leg / 0.08, 1);
      const fadeOut = Math.min((1 - leg) / 0.08, 1);
      (ref.current.material as THREE.MeshStandardMaterial).opacity = Math.min(fadeIn, fadeOut);
    }
  });

  return (
    <Trail width={1.4} length={3} color={INK} attenuation={(t) => t * t}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color={INK} emissive={INK} emissiveIntensity={0.4} transparent />
      </mesh>
    </Trail>
  );
}

function SyncBadge() {
  const checkRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const cycle = 3.2;
    const t = (state.clock.elapsedTime % cycle) / cycle;
    const visible = t > 0.52 && t < 0.92;
    if (checkRef.current) {
      const target = visible ? 1 : 0;
      checkRef.current.scale.setScalar(THREE.MathUtils.lerp(checkRef.current.scale.x, target, 0.25));
    }
  });

  return (
    <group position={[0, -0.75, 0.1]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.18, 0.015, 16, 48]} />
        <meshStandardMaterial color={INK_SOFT} roughness={0.6} />
      </mesh>
      <group ref={checkRef} scale={0}>
        <mesh position={[-0.03, -0.01, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.1, 0.03, 0.02]} />
          <meshStandardMaterial color={INK} />
        </mesh>
        <mesh position={[0.03, 0.03, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.16, 0.03, 0.02]} />
          <meshStandardMaterial color={INK} />
        </mesh>
      </group>
    </group>
  );
}

export function CollabVisual3D() {
  return (
    <Stage cameraPosition={[0, 0.9, 4.6]} fov={30}>
      <group position={[0, -0.15, 0]}>
        <AvatarCard x={-0.78} />
        <AvatarCard x={0.78} />
        <SyncPacket />
        <SyncBadge />
      </group>
    </Stage>
  );
}

function DeployBar({ index }: { index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const full = [0.9, 0.65, 0.78, 0.45, 0.58][index];

  useFrame((state) => {
    const cycle = 3.8;
    const start = 0.35 + index * 0.3;
    const hold = 2.1;
    const t = state.clock.elapsedTime % cycle;
    let h = 0;
    if (t > start && t < start + 0.35) {
      const p = (t - start) / 0.35;
      h = full * (1 - Math.pow(1 - p, 3));
    } else if (t >= start + 0.35 && t < start + hold) {
      h = full;
    } else if (t >= start + hold && t < start + hold + 0.25) {
      const p = (t - start - hold) / 0.25;
      h = full * (1 - p);
    }
    if (ref.current) {
      ref.current.scale.y = Math.max(h, 0.001);
      ref.current.position.y = (Math.max(h, 0.001) * 0.5) - 0.5;
    }
  });

  return (
    <mesh ref={ref} position={[-0.75 + index * 0.33, -0.5, 0.08]} castShadow>
      <boxGeometry args={[0.22, 1, 0.1]} />
      <meshPhysicalMaterial color={INK} roughness={0.35} metalness={0.15} clearcoat={0.4} />
    </mesh>
  );
}

function TerminalStatusLight() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = (Math.sin(t * 2.5) + 1) / 2;
    if (ref.current) {
      (ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.3 + p * 0.9;
    }
  });
  return (
    <mesh ref={ref} position={[-0.95, -1.08, 0.12]}>
      <sphereGeometry args={[0.045, 16, 16]} />
      <meshStandardMaterial color={INK} emissive={INK} emissiveIntensity={0.6} />
    </mesh>
  );
}

export function DeployVisual3D() {
  return (
    <Stage cameraPosition={[0, 0.5, 4.8]} fov={28}>
      <group rotation={[0, -0.12, 0]} position={[0, -0.1, 0]}>
        <RoundedBox args={[2.3, 1.75, 0.12]} radius={0.08} smoothness={4} castShadow receiveShadow>
          <meshPhysicalMaterial color={PAPER} roughness={0.5} metalness={0.05} clearcoat={0.25} />
        </RoundedBox>

        <mesh position={[0, 0.72, 0.07]}>
          <boxGeometry args={[2.3, 0.02, 0.01]} />
          <meshStandardMaterial color={INK_SOFT} transparent opacity={0.4} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[-0.95 + i * 0.14, 0.78, 0.09]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color={INK_SOFT} transparent opacity={0.5} />
          </mesh>
        ))}

        {[0, 1, 2, 3, 4].map((i) => (
          <DeployBar key={i} index={i} />
        ))}

        <TerminalStatusLight />
        <mesh position={[0, -1.08, 0.1]}>
          <boxGeometry args={[0.55, 0.06, 0.01]} />
          <meshStandardMaterial color={INK_SOFT} transparent opacity={0.35} />
        </mesh>
      </group>
    </Stage>
  );
}

function shieldOutline() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.05);
  shape.lineTo(0.78, 0.72);
  shape.lineTo(0.78, -0.1);
  shape.bezierCurveTo(0.78, -0.75, 0.45, -1.05, 0, -1.25);
  shape.bezierCurveTo(-0.45, -1.05, -0.78, -0.75, -0.78, -0.1);
  shape.lineTo(-0.78, 0.72);
  shape.closePath();
  return shape;
}

function Shield() {
  const groupRef = useRef<THREE.Group>(null);
  const scanRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const shape = shieldOutline();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 24,
    });
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.22;
    }
    if (scanRef.current) {
      const p = (t * 0.35) % 1;
      scanRef.current.position.y = 1.05 - p * 2.3;
      (scanRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.5 * Math.sin(p * Math.PI);
    }
  });

  return (
    <group ref={groupRef} scale={0.72}>
      <mesh geometry={geometry} castShadow receiveShadow position={[0, 0, -0.11]}>
        <meshPhysicalMaterial
          color={INK}
          roughness={0.28}
          metalness={0.75}
          clearcoat={0.5}
          clearcoatRoughness={0.3}
        />
      </mesh>

      <mesh position={[0, 0.05, 0.14]} castShadow>
        <boxGeometry args={[0.46, 0.38, 0.16]} />
        <meshPhysicalMaterial color={PAPER} roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.3, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.15, 0.045, 16, 32, Math.PI]} />
        <meshPhysicalMaterial color={PAPER} roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.03, 0.23]}>
        <circleGeometry args={[0.055, 24]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      <mesh position={[0, -0.02, 0.23]}>
        <boxGeometry args={[0.04, 0.1, 0.01]} />
        <meshStandardMaterial color={INK} />
      </mesh>

      <mesh ref={scanRef} position={[0, 1.05, 0.2]}>
        <boxGeometry args={[1.5, 0.03, 0.01]} />
        <meshBasicMaterial color={PAPER} transparent opacity={0} />
      </mesh>
    </group>
  );
}

export function SecurityVisual3D() {
  return (
    <Stage cameraPosition={[0, 0.2, 4.6]} fov={30}>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
        <Shield />
      </Float>
    </Stage>
  );
}
