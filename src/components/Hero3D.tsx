import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { HERO_CONTENT } from '../data/content';
import { MagneticButton } from './MagneticButton';

/* Detect WebGL availability & software WebGL (SwiftShader/llvmpipe) */
function probeWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof window === 'undefined') return { supported: false, isSoftwareGl: true };
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

/* Error boundary so 3D failure always degrades cleanly to CSS 3D fallback */
class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* Reusable math helpers outside render loop */
const _targetPos = new THREE.Vector3();

/* Composite 3D Terrain, Arch Dam & Winding Highway Scene */
const InfrastructureWorld: React.FC<{
  mouseRef: React.RefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}> = ({ mouseRef, reducedMotion }) => {
  const rootGroup = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const { camera } = useThree();

  /* 1. Sculpted Oman canyon / mountain terrain mesh + wireframe overlay */
  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(34, 28, 56, 46);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Gorge valley running along Z near X = 0
      const gorgeDist = Math.abs(x + Math.sin(z * 0.22) * 1.4);
      const canyonWall = Math.min(4.8, Math.pow(Math.max(0, gorgeDist - 2.1), 1.38) * 0.42);
      const ridgeNoise =
        Math.sin(x * 0.45 + z * 0.28) * 0.65 +
        Math.cos(x * 0.23 - z * 0.52) * 0.48 +
        Math.sin(x * 0.9 + z * 0.8) * 0.16;

      // Flatten foreground road terrace slightly
      const roadFade = THREE.MathUtils.smoothstep(z, 3, 12);
      const y = (canyonWall + ridgeNoise * Math.min(1, gorgeDist * 0.22)) * (1 - roadFade * 0.55) - 1.4;
      pos.setY(i, y);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  /* 2. Composite Arch Dam geometry (curved main wall + crest parapet + spillway ribs) */
  const damParts = useMemo(() => {
    // Curved arch wall built as custom lofted BufferGeometry
    const segsU = 28;
    const segsV = 10;
    const positions: number[] = [];
    const indices: number[] = [];
    const radius = 5.4;
    const arcSpan = Math.PI * 0.46;
    const height = 3.15;

    for (let iv = 0; iv <= segsV; iv++) {
      const v = iv / segsV; // 0 bottom -> 1 crest
      const y = -1.35 + v * height;
      const rOffset = radius - (1 - v) * 0.45; // batter slope on downstream face
      const thickness = 0.55 - v * 0.22;

      for (let iu = 0; iu <= segsU; iu++) {
        const u = iu / segsU;
        const angle = -arcSpan / 2 + u * arcSpan;
        const x = Math.sin(angle) * rOffset;
        const z = -Math.cos(angle) * rOffset + 2.6;
        positions.push(x, y, z + thickness * 0.5);
      }
    }

    for (let iv = 0; iv < segsV; iv++) {
      for (let iu = 0; iu < segsU; iu++) {
        const a = iv * (segsU + 1) + iu;
        const b = a + 1;
        const c = a + (segsU + 1);
        const d = c + 1;
        indices.push(a, b, d, a, d, c);
      }
    }

    const wallGeo = new THREE.BufferGeometry();
    wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    wallGeo.setIndex(indices);
    wallGeo.computeVertexNormals();

    // Glowing crest arch curve
    const crestPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 36; i++) {
      const u = i / 36;
      const angle = -arcSpan / 2 + u * arcSpan;
      crestPts.push(
        new THREE.Vector3(
          Math.sin(angle) * (radius + 0.14),
          -1.35 + height + 0.08,
          -Math.cos(angle) * (radius + 0.14) + 2.6,
        ),
      );
    }
    const crestCurve = new THREE.CatmullRomCurve3(crestPts);
    const crestTubeGeo = new THREE.TubeGeometry(crestCurve, 48, 0.055, 8, false);

    // Spillway buttress pier positions along central crest
    const buttresses: { x: number; z: number; rotY: number }[] = [];
    for (let k = -2; k <= 2; k++) {
      const angle = k * 0.16;
      buttresses.push({
        x: Math.sin(angle) * (radius - 0.05),
        z: -Math.cos(angle) * (radius - 0.05) + 2.75,
        rotY: -angle,
      });
    }

    return { wallGeo, crestTubeGeo, buttresses };
  }, []);

  /* 3. Winding mountain highway path + glowing lane lines + flowing yellow particles */
  const roadData = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-12.5, 0.85, 7.2),
      new THREE.Vector3(-7.4, 0.22, 4.9),
      new THREE.Vector3(-2.6, -0.35, 3.8),
      new THREE.Vector3(2.2, -0.45, 5.1),
      new THREE.Vector3(6.8, 0.18, 3.4),
      new THREE.Vector3(11.6, 1.1, -0.6),
      new THREE.Vector3(14.0, 1.65, -4.5),
    ]);

    const mainRoadGeo = new THREE.TubeGeometry(curve, 96, 0.13, 6, false);

    // Offset dual edge rails for highway corridor silhouette
    const leftPts: THREE.Vector3[] = [];
    const rightPts: THREE.Vector3[] = [];
    const samples = 80;
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const p = curve.getPoint(t);
      const tangent = curve.getTangent(t).normalize();
      const side = new THREE.Vector3().crossVectors(tangent, up).normalize();
      leftPts.push(p.clone().addScaledVector(side, 0.48));
      rightPts.push(p.clone().addScaledVector(side, -0.48));
    }

    const leftLineGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(leftPts),
      84,
      0.025,
      6,
      false,
    );
    const rightLineGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(rightPts),
      84,
      0.025,
      6,
      false,
    );

    // Road flow particles
    const particleCount = 140;
    const particleOffsets = new Float32Array(particleCount);
    const particleLanes = new Float32Array(particleCount);
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particleOffsets[i] = Math.random();
      particleLanes[i] = (Math.random() - 0.5) * 0.72;
      const pt = curve.getPoint(particleOffsets[i]);
      particlePositions[i * 3] = pt.x;
      particlePositions[i * 3 + 1] = pt.y + 0.14;
      particlePositions[i * 3 + 2] = pt.z;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3),
    );

    return {
      curve,
      mainRoadGeo,
      leftLineGeo,
      rightLineGeo,
      particleGeo,
      particleOffsets,
      particleLanes,
      particleCount,
    };
  }, []);

  /* Dispose procedural geometries on unmount */
  useEffect(() => {
    return () => {
      terrainGeo.dispose();
      damParts.wallGeo.dispose();
      damParts.crestTubeGeo.dispose();
      roadData.mainRoadGeo.dispose();
      roadData.leftLineGeo.dispose();
      roadData.rightLineGeo.dispose();
      roadData.particleGeo.dispose();
    };
  }, [terrainGeo, damParts, roadData]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    // Smooth camera parallax responding to pointer
    const mx = mouseRef.current?.x ?? 0;
    const my = mouseRef.current?.y ?? 0;
    _targetPos.set(
      mx * 1.45 + (reducedMotion ? 0 : Math.sin(elapsed * 0.18) * 0.65),
      4.35 + my * 0.75,
      11.6 + (reducedMotion ? 0 : Math.cos(elapsed * 0.15) * 0.4),
    );

    camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 3.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 3.2, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 3.2, dt);
    camera.lookAt(0, 0.2, -1.2);

    // Subtle idle rotation of the world assembly
    if (rootGroup.current && !reducedMotion) {
      rootGroup.current.rotation.y = Math.sin(elapsed * 0.12) * 0.08;
    }

    // Animate yellow highway light particles along road curve
    if (particlesRef.current && !reducedMotion) {
      const posAttr = roadData.particleGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < roadData.particleCount; i++) {
        const t = (roadData.particleOffsets[i] + elapsed * 0.065) % 1;
        const p = roadData.curve.getPoint(t);
        posAttr.setXYZ(
          i,
          p.x + roadData.particleLanes[i] * 0.5,
          p.y + 0.16 + Math.sin(elapsed * 2 + i) * 0.03,
          p.z + roadData.particleLanes[i] * 0.3,
        );
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <>
      <color attach="background" args={['#0A0A0A']} />
      <fog attach="fog" args={['#0A0A0A', 11, 27]} />

      <ambientLight intensity={0.45} />
      <directionalLight position={[7, 11, 8]} intensity={1.8} color="#FFE48F" />
      <directionalLight position={[-8, 5, -6]} intensity={0.75} color="#FFC400" />
      <pointLight position={[0, 2.2, -1.6]} intensity={2.4} distance={14} color="#FFC400" />

      <group ref={rootGroup} position={[0, -0.35, 0]}>
        {/* Dark sculpted terrain base */}
        <mesh geometry={terrainGeo}>
          <meshStandardMaterial
            color="#111111"
            roughness={0.92}
            metalness={0.12}
            flatShading
          />
        </mesh>

        {/* Topographic wireframe terrain grid */}
        <mesh geometry={terrainGeo} position={[0, 0.025, 0]}>
          <meshBasicMaterial
            color="#FFC400"
            wireframe
            transparent
            opacity={0.13}
          />
        </mesh>

        {/* Composite Arch Dam Assembly */}
        <group position={[0, 0, -1.6]}>
          {/* Solid concrete arch shell */}
          <mesh geometry={damParts.wallGeo}>
            <meshStandardMaterial
              color="#1A1A1A"
              roughness={0.68}
              metalness={0.28}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Engineering wireframe ribs on dam wall */}
          <mesh geometry={damParts.wallGeo} position={[0, 0, 0.03]}>
            <meshBasicMaterial
              color="#FFC400"
              wireframe
              transparent
              opacity={0.34}
            />
          </mesh>

          {/* Glowing yellow crest roadway arch */}
          <mesh geometry={damParts.crestTubeGeo}>
            <meshBasicMaterial color="#FFC400" />
          </mesh>

          {/* Spillway piers / buttresses */}
          {damParts.buttresses.map((b, idx) => (
            <group key={idx} position={[b.x, 0.25, b.z]} rotation={[0, b.rotY, 0]}>
              <mesh>
                <boxGeometry args={[0.24, 3.0, 0.52]} />
                <meshStandardMaterial
                  color="#161616"
                  roughness={0.55}
                  metalness={0.35}
                />
              </mesh>
              <mesh position={[0, 1.56, 0]}>
                <boxGeometry args={[0.28, 0.1, 0.56]} />
                <meshBasicMaterial color="#FFC400" />
              </mesh>
            </group>
          ))}

          {/* Dark reflective reservoir surface behind dam */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.72, -5.8]}>
            <planeGeometry args={[10, 8.5]} />
            <meshStandardMaterial
              color="#0D0D0D"
              roughness={0.18}
              metalness={0.82}
            />
          </mesh>
        </group>

        {/* Winding Highway Corridor */}
        <group position={[0, 0.05, 0]}>
          <mesh geometry={roadData.mainRoadGeo}>
            <meshStandardMaterial
              color="#181818"
              roughness={0.55}
              metalness={0.25}
            />
          </mesh>
          <mesh geometry={roadData.leftLineGeo}>
            <meshBasicMaterial color="#FFC400" transparent opacity={0.85} />
          </mesh>
          <mesh geometry={roadData.rightLineGeo}>
            <meshBasicMaterial color="#FFC400" transparent opacity={0.85} />
          </mesh>
          <points ref={particlesRef} geometry={roadData.particleGeo}>
            <pointsMaterial
              color="#FFD84D"
              size={0.14}
              transparent
              opacity={0.95}
              sizeAttenuation
            />
          </points>
        </group>
      </group>
    </>
  );
};

/* Graceful CSS 3D fallback if WebGL is unavailable */
const HeroCssFallback: React.FC = () => (
  <div
    aria-hidden="true"
    className="absolute inset-0 overflow-hidden bg-[#0A0A0A]"
  >
    <div
      className="absolute inset-0 opacity-30"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,196,0,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,196,0,0.22) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
        transform: 'perspective(900px) rotateX(64deg) translateY(160px) scale(1.6)',
        transformOrigin: 'center center',
      }}
    />
    <svg
      viewBox="0 0 1200 600"
      className="absolute inset-0 h-full w-full opacity-50"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M280 340 C420 200, 780 200, 920 340"
        fill="none"
        stroke="#FFC400"
        strokeWidth="3"
      />
      <path
        d="M80 490 C320 420, 560 470, 780 410 C940 365, 1080 390, 1180 350"
        fill="none"
        stroke="#FFC400"
        strokeWidth="2.5"
        strokeDasharray="10 8"
      />
    </svg>
  </div>
);

export const Hero3D: React.FC = () => {
  const mouseRef = useRef({ x: 0, y: 0 });
  const [webglInfo, setWebglInfo] = useState<{
    supported: boolean;
    isSoftwareGl: boolean;
  }>({ supported: false, isSoftwareGl: true });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglInfo(probeWebGL());
    setReducedMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    mouseRef.current = { x, y };
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0A0A0A] pt-28 pb-8 sm:pt-32"
    >
      {/* 3D WebGL Canvas Layer */}
      <div className="absolute inset-0 z-0">
        {webglInfo.supported ? (
          <SceneErrorBoundary fallback={<HeroCssFallback />}>
            <Canvas
              dpr={webglInfo.isSoftwareGl ? 1 : [1, 1.75]}
              camera={{ position: [0, 4.35, 11.6], fov: 44, near: 0.1, far: 100 }}
              gl={{
                antialias: !webglInfo.isSoftwareGl,
                powerPreference: 'high-performance',
                alpha: false,
              }}
            >
              <InfrastructureWorld
                mouseRef={mouseRef}
                reducedMotion={reducedMotion}
              />
            </Canvas>
          </SceneErrorBoundary>
        ) : (
          <HeroCssFallback />
        )}

        {/* Measured obsidian gradient scrim for crisp WCAG contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/45 to-[#0A0A0A]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/85 via-[#0A0A0A]/35 to-transparent"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1280px] px-5 py-10 sm:px-8 lg:py-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="inline-flex items-center gap-3 rounded-full border border-[#FFC400]/35 bg-[#0A0A0A]/85 px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFC400]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-wide text-[#FFC400]">
              {HERO_CONTENT.eyebrow}
            </span>
          </motion.div>

          {/* Single H1 with word-by-word masked slide-up reveal */}
          <h1
            className="mt-6 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.035em] text-white"
            style={{ textWrap: 'balance' }}
          >
            {HERO_CONTENT.headlineWords.map((word, idx) => {
              const isHighlight = word === 'Roads,' || word === 'Dams';
              return (
                <span
                  key={`${word}-${idx}`}
                  className="mr-[0.24em] inline-block overflow-hidden align-top pb-1"
                >
                  <motion.span
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.58,
                      delay: 0.22 + idx * 0.055,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block ${isHighlight ? 'text-[#FFC400]' : 'text-white'}`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.62 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            {HERO_CONTENT.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.74 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href={HERO_CONTENT.primaryCta.href}
              variant="primary"
              size="lg"
              showArrow
            >
              {HERO_CONTENT.primaryCta.label}
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
