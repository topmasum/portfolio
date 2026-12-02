"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// A glowing "neural network": drifting particles joined by lines when close.
// The whole network tilts toward the mouse.

const MAX_DIST = 1.35;
const MAX_LINES = 1600;

const pointVertex = /* glsl */ `
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vSeed;
  void main() {
    vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.6 + aSeed * 0.8) / -mv.z;
  }
`;

const pointFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 2.2);
    gl_FragColor = vec4(mix(uColorA, uColorB, vSeed), a);
  }
`;

function Network({ count, reduced }: { count: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pointsGeo = useRef<THREE.BufferGeometry>(null);
  const linesGeo = useRef<THREE.BufferGeometry>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const data = useMemo(() => {
    const base = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // random point inside a wide ellipsoid
      const r = 3.4 * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      base[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.5;
      base[i * 3 + 1] = r * Math.cos(phi) * 0.85;
      base[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      seeds[i] = Math.random();
    }
    return {
      base,
      seeds,
      positions: base.slice(),
      linePositions: new Float32Array(MAX_LINES * 6),
      lineColors: new Float32Array(MAX_LINES * 6),
    };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uSize: { value: 70 },
      uPixelRatio: { value: 1 },
      uColorA: { value: new THREE.Color("#5ef2ff") },
      uColorB: { value: new THREE.Color("#8b5cf6") },
    }),
    []
  );

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const cyan = useMemo(() => new THREE.Color("#5ef2ff"), []);
  const violet = useMemo(() => new THREE.Color("#8b5cf6"), []);

  useFrame((state, delta) => {
    const { base, seeds, positions, linePositions, lineColors } = data;
    const t = state.clock.elapsedTime * (reduced ? 0.1 : 0.45);

    // drift particles
    for (let i = 0; i < count; i++) {
      const s = seeds[i] * 10;
      positions[i * 3] = base[i * 3] + Math.sin(t + s) * 0.18;
      positions[i * 3 + 1] = base[i * 3 + 1] + Math.cos(t * 0.8 + s) * 0.18;
      positions[i * 3 + 2] = base[i * 3 + 2] + Math.sin(t * 0.6 + s * 2) * 0.18;
    }

    // connect close particles; colour fades with distance (additive blending → black = invisible)
    let n = 0;
    const maxD2 = MAX_DIST * MAX_DIST;
    for (let i = 0; i < count && n < MAX_LINES; i++) {
      for (let j = i + 1; j < count && n < MAX_LINES; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > maxD2) continue;
        const a = (1 - Math.sqrt(d2) / MAX_DIST) * 0.55;
        const o = n * 6;
        for (let k = 0; k < 3; k++) {
          linePositions[o + k] = positions[i * 3 + k];
          linePositions[o + 3 + k] = positions[j * 3 + k];
        }
        lineColors[o] = cyan.r * a;
        lineColors[o + 1] = cyan.g * a;
        lineColors[o + 2] = cyan.b * a;
        lineColors[o + 3] = violet.r * a;
        lineColors[o + 4] = violet.g * a;
        lineColors[o + 5] = violet.b * a;
        n++;
      }
    }

    if (pointsGeo.current) pointsGeo.current.attributes.position.needsUpdate = true;
    if (linesGeo.current) {
      linesGeo.current.setDrawRange(0, n * 2);
      linesGeo.current.attributes.position.needsUpdate = true;
      linesGeo.current.attributes.color.needsUpdate = true;
    }
    if (material.current) material.current.uniforms.uPixelRatio.value = state.viewport.dpr;

    // slow spin + tilt toward the mouse
    const g = group.current;
    if (g) {
      g.rotation.y += delta * (reduced ? 0.01 : 0.06);
      g.rotation.x += (mouse.current.y * 0.25 - g.rotation.x) * 0.04;
      g.position.x += (mouse.current.x * 0.35 - g.position.x) * 0.04;
    }
  });

  return (
    <group ref={group}>
      <points frustumCulled={false}>
        <bufferGeometry ref={pointsGeo}>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[data.seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={pointVertex}
          fragmentShader={pointFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments frustumCulled={false}>
        <bufferGeometry ref={linesGeo}>
          <bufferAttribute attach="attributes-position" args={[data.linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[data.lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

export default function HeroScene() {
  const [config, setConfig] = useState<{ count: number; reduced: boolean } | null>(null);

  useEffect(() => {
    setConfig({
      count: window.innerWidth < 768 ? 90 : 160, // fewer particles on phones
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  if (!config) return null;

  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 50 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <Network count={config.count} reduced={config.reduced} />
    </Canvas>
  );
}
