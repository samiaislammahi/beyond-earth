"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

/**
 * Generates an offscreen CanvasTexture depicting Earth's continents, ocean gradients,
 * futuristic aerospace latitude/longitude telemetry lines, and luminous cyan rim cities.
 * Runs 100% locally in WebGL without external texture CORS failures.
 */
function createProceduralEarthTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // Deep ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#0A1B3D");
  oceanGrad.addColorStop(0.2, "#071636");
  oceanGrad.addColorStop(0.5, "#081C44");
  oceanGrad.addColorStop(0.8, "#071636");
  oceanGrad.addColorStop(1, "#0D244D");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle aerospace grid lines
  ctx.strokeStyle = "rgba(34, 211, 238, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += width / 12) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += height / 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const drawLandPolygon = (points: [number, number][], fill: string) => {
    ctx.beginPath();
    points.forEach(([lon, lat], idx) => {
      const px = ((lon + 180) / 360) * width;
      const py = ((90 - lat) / 180) * height;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = "rgba(34, 211, 238, 0.45)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  };

  const landColor = "#14356B";

  // North America
  drawLandPolygon(
    [
      [-165, 65], [-140, 70], [-95, 72], [-75, 62], [-55, 50],
      [-70, 42], [-80, 26], [-96, 18], [-84, 9], [-92, 14],
      [-105, 20], [-115, 30], [-125, 42], [-135, 56], [-158, 58],
    ],
    landColor
  );

  // Greenland
  drawLandPolygon(
    [[-52, 82], [-22, 81], [-18, 70], [-42, 60], [-56, 68]],
    "#183E78"
  );

  // South America
  drawLandPolygon(
    [
      [-80, 11], [-62, 10], [-35, -6], [-40, -22], [-55, -35],
      [-68, -54], [-75, -45], [-71, -18], [-81, -5],
    ],
    landColor
  );

  // Europe
  drawLandPolygon(
    [
      [-9, 36], [3, 43], [-4, 49], [10, 56], [24, 68],
      [42, 67], [52, 56], [40, 44], [26, 39], [14, 40], [0, 38],
    ],
    landColor
  );

  // Africa
  drawLandPolygon(
    [
      [-17, 15], [-6, 35], [10, 37], [32, 31], [44, 12],
      [51, 11], [40, -10], [28, -33], [16, -34], [12, -16],
      [9, 4], [-8, 5],
    ],
    landColor
  );

  // Asia
  drawLandPolygon(
    [
      [35, 42], [52, 56], [70, 70], [115, 73], [165, 67],
      [152, 52], [135, 44], [122, 38], [120, 24], [106, 10],
      [96, 16], [89, 22], [80, 8], [72, 20], [60, 25],
      [48, 29], [36, 34],
    ],
    landColor
  );

  // Australia
  drawLandPolygon(
    [[114, -22], [130, -12], [143, -12], [153, -27], [146, -38], [128, -33], [115, -34]],
    landColor
  );

  // Antarctica polar rim
  drawLandPolygon(
    [[-180, -72], [-90, -74], [0, -70], [90, -72], [180, -72], [180, -90], [-180, -90]],
    "#193B6B"
  );

  // Atmospheric cloud wisps
  ctx.fillStyle = "rgba(241, 245, 249, 0.08)";
  for (let i = 0; i < 42; i++) {
    const cx = ((i * 197) % width);
    const cy = 60 + ((i * 89) % (height - 120));
    ctx.beginPath();
    ctx.ellipse(cx, cy, 38 + (i % 40), 7 + (i % 9), 0.15, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle glowing research node near Bangladesh (23.7N, 90.4E)
  const bdX = ((90.4 + 180) / 360) * width;
  const bdY = ((90 - 23.7) / 180) * height;
  const glow = ctx.createRadialGradient(bdX, bdY, 1, bdX, bdY, 16);
  glow.addColorStop(0, "rgba(34, 211, 238, 1)");
  glow.addColorStop(0.5, "rgba(34, 211, 238, 0.35)");
  glow.addColorStop(1, "rgba(34, 211, 238, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(bdX, bdY, 16, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

interface EarthRigProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

function EarthRig({ reducedMotion, isMobile }: EarthRigProps) {
  const earthRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const beaconOrbitRef = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const earthTexture = useMemo(() => createProceduralEarthTexture(), []);

  useEffect(() => {
    return () => {
      earthTexture.dispose();
    };
  }, [earthTexture]);

  useFrame((_state, delta) => {
    if (reducedMotion) return;

    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.13;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.08;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.06;
    }
    if (beaconOrbitRef.current) {
      beaconOrbitRef.current.rotation.y += delta * 0.34;
    }
    if (groupRef.current && !isMobile) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.12,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.18,
        0.04
      );
    }
  });

  const segments = isMobile ? 40 : 64;

  return (
    <group
      ref={groupRef}
      scale={isMobile ? 0.76 : 1}
      position={isMobile ? [0.42, -1.05, -0.75] : [0.22, 0.28, -0.3]}
    >
      {/* Main Earth Sphere */}
      <mesh ref={earthRef} rotation={[0.22, -1.65, 0.12]}>
        <sphereGeometry args={[1.65, segments, segments]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={0.62}
          metalness={0.18}
          emissive="#0A254D"
          emissiveIntensity={0.48}
        />
      </mesh>

      {/* Atmospheric Fresnel Halo */}
      <mesh scale={1.08}>
        <sphereGeometry args={[1.65, segments, segments]} />
        <meshBasicMaterial
          color="#22D3EE"
          transparent
          opacity={0.13}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Outer Orbital Telemetry Rings */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
        <torusGeometry args={[2.22, 0.011, 12, isMobile ? 72 : 120]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.45} />
      </mesh>

      <mesh ref={ringTwoRef} rotation={[Math.PI / 2.9, -0.45, 0]}>
        <torusGeometry args={[2.52, 0.008, 12, isMobile ? 72 : 120]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.34} />
      </mesh>

      {/* Orbiting LEO Micro-Satellite Beacon */}
      <group rotation={[0.38, 0.2, -0.25]}>
        <group ref={beaconOrbitRef}>
          <mesh position={[2.22, 0, 0]}>
            <sphereGeometry args={[0.048, 12, 12]} />
            <meshBasicMaterial color="#22D3EE" />
          </mesh>
          <mesh position={[2.22, 0, 0]} scale={2.4}>
            <sphereGeometry args={[0.048, 10, 10]} />
            <meshBasicMaterial color="#22D3EE" transparent opacity={0.22} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function EarthScene({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.35] : [1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.85} color="#93C5FD" />
      <directionalLight position={[5, 3, 4]} intensity={2.3} color="#F1F5F9" />
      <pointLight position={[-4, -2, -3]} intensity={1.1} color="#22D3EE" />
      <Stars
        radius={80}
        depth={45}
        count={isMobile ? 950 : 2400}
        factor={3.4}
        saturation={0.2}
        fade
        speed={reducedMotion ? 0 : 0.45}
      />
      <EarthRig reducedMotion={reducedMotion} isMobile={isMobile} />
    </Canvas>
  );
}
