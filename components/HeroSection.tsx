'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Html, useProgress } from '@react-three/drei';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type ComponentType, type CSSProperties } from 'react';
import type { Group, Mesh } from 'three';
import { SiAndroid, SiAmazonaws, SiFirebase, SiFastapi, SiKotlin } from 'react-icons/si';
import { Button } from './ui/Button';

const phrases = [
  'Kotlin Full Stack Engineer',
  'Android Product Developer',
  'Mobile-first Backend Builder',
  'Shipping polished app experiences',
];

const techChips = ['Kotlin', 'Compose', 'FastAPI', 'Firebase', 'AWS', 'Android Studio'];

const terminalEntries = [
  '$ git checkout main',
  '$ npm run lint',
  '$ npm run build:android',
  '$ firebase deploy --only hosting,functions',
  '✔ production workflow complete',
];

const floatingIcons: {
  Icon: ComponentType<{ className?: string; style?: CSSProperties }>;
  label: string;
  color: string;
  position: [number, number, number];
  size: number;
}[] = [
  { Icon: SiKotlin, label: 'Kotlin', color: '#7c3aed', position: [1.2, 0.8, 0.35], size: 36 },
  { Icon: SiAndroid, label: 'Android', color: '#3ddc84', position: [-1.1, 0.75, 0.4], size: 30 },
  { Icon: SiFastapi, label: 'FastAPI', color: '#0ea5e9', position: [0.85, -0.65, 0.45], size: 28 },
  { Icon: SiFirebase, label: 'Firebase', color: '#f59e0b', position: [-0.9, -0.8, 0.45], size: 28 },
  { Icon: SiAmazonaws, label: 'AWS', color: '#f97316', position: [0.2, 1.1, -0.15], size: 28 },
];

function Loader() {
  const { active, progress } = useProgress();
  return active ? (
    <Html center>
      <div className="rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-sm text-white shadow-soft">
        Loading avatar {progress.toFixed(0)}%
      </div>
    </Html>
  ) : null;
}

function FloatingIcon({ Icon, position, color, size, index }: {
  Icon: ComponentType<{ className?: string; style?: CSSProperties }>;
  position: [number, number, number];
  color: string;
  size: number;
  index: number;
}) {
  const ref = useRef<Group>(null!);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const time = clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(time * 1.4 + index) * 0.08;
    ref.current.position.x = position[0] + Math.cos(time * 1.1 + index * 0.7) * 0.06;
    ref.current.position.z = position[2] + Math.sin(time * 0.9 + index * 1.2) * 0.04;
  });

  return (
    <group ref={ref} position={position}>
      <Html center>
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-white/10 bg-white/10 text-white shadow-glow backdrop-blur-xl" style={{ boxShadow: '0 20px 80px rgba(15, 23, 42, 0.18)' }}>
          <Icon className="h-full w-full" style={{ color }} />
        </div>
      </Html>
    </group>
  );
}

function AvatarModel({ pointer }: { pointer: [number, number] }) {
  const group = useRef<Group>(null!);
  const leftLid = useRef<Mesh>(null!);
  const rightLid = useRef<Mesh>(null!);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (!group.current) return;
    const time = clock.getElapsedTime();
    const floatAmount = reducedMotion ? 0 : Math.sin(time * 1.2) * 0.08;
    const breath = reducedMotion ? 1 : 1 + Math.sin(time * 1.7) * 0.015;
    group.current.position.y = floatAmount;
    group.current.scale.set(breath, breath, breath);
    group.current.rotation.y = pointer[0] * 0.25;
    group.current.rotation.x = pointer[1] * 0.12;

    const blinkFactor = 1 - Math.pow(Math.max(0, Math.sin(time * 0.8)), 16);
    const lidScale = reducedMotion ? 1 : Math.max(0.16, blinkFactor);
    if (leftLid.current && rightLid.current) {
      leftLid.current.scale.y = lidScale;
      rightLid.current.scale.y = lidScale;
    }
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0.9, 0]}> 
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="#e2d9f2" metalness={0.2} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[1.2, 1.4, 0.7]} />
        <meshStandardMaterial color="#1e293b" metalness={0.1} roughness={0.35} />
      </mesh>
      <mesh position={[-0.8, -0.1, 0]} rotation={[0, 0, 0.4]}>
        <capsuleGeometry args={[0.17, 0.8, 8, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.05} roughness={0.45} />
      </mesh>
      <mesh position={[0.8, -0.1, 0]} rotation={[0, 0, -0.4]}>
        <capsuleGeometry args={[0.17, 0.8, 8, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.05} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.05, 0.4]} rotation={[-0.25, 0, 0]}> 
        <boxGeometry args={[1.05, 0.35, 0.35]} />
        <meshStandardMaterial color="#111827" metalness={0.1} roughness={0.4} />
      </mesh>
      <mesh position={[-0.22, 0.95, 0.62]} rotation={[0, 0, -0.2]}> 
        <boxGeometry args={[0.28, 0.1, 0.08]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[0.22, 0.95, 0.62]} rotation={[0, 0, 0.2]}> 
        <boxGeometry args={[0.28, 0.1, 0.08]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[-0.24, 0.9, 0.61]}> 
        <boxGeometry args={[0.22, 0.08, 0.08]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.24, 0.9, 0.61]}> 
        <boxGeometry args={[0.22, 0.08, 0.08]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh ref={leftLid} position={[-0.24, 0.92, 0.65]}> 
        <boxGeometry args={[0.24, 0.06, 0.02]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <mesh ref={rightLid} position={[0.24, 0.92, 0.65]}> 
        <boxGeometry args={[0.24, 0.06, 0.02]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
    </group>
  );
}

export function HeroSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState('');
  const [cursor, setCursor] = useState(true);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [pointer, setPointer] = useState<[number, number]>([0, 0]);

  useEffect(() => {
    const interval = setInterval(() => setCursor((value) => !value), 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const phrase = phrases[phraseIndex];
    let current = '';
    let i = 0;
    const typing = setInterval(() => {
      current += phrase[i];
      setText(current);
      i += 1;
      if (i === phrase.length) {
        clearInterval(typing);
        setTimeout(() => setPhraseIndex((currentIndex) => (currentIndex + 1) % phrases.length), 1800);
      }
    }, 80);
    return () => clearInterval(typing);
  }, [phraseIndex]);

  useEffect(() => {
    if (terminalLines.length >= terminalEntries.length) {
      return;
    }

    const timer = setTimeout(() => {
      setTerminalLines((current) => [...current, terminalEntries[current.length]]);
    }, 800);

    return () => clearTimeout(timer);
  }, [terminalLines]);

  const techBadges = useMemo(
    () =>
      techChips.map((label) => (
        <span
          key={label}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-[#d4d4d8] shadow-soft transition hover:border-[#7C3AED]/40 hover:bg-white/10"
        >
          {label}
        </span>
      )),
    []
  );

  return (
    <section className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center" id="hero">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <p className="text-sm uppercase tracking-[0.35em] text-[#7C3AED]">Hello, I&apos;m</p>
        <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl">ANIKET RAJ</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-[#d4d4d8]">
          I build premium Android products with Kotlin-first architecture, production-ready backend services, and launch workflow automation.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#e5e7eb]">
          <span className="font-medium text-white">{text}</span>
          <span className="inline-block h-5 w-1 rounded-full bg-white/80" style={{ opacity: cursor ? 1 : 0 }} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="primary" size="default" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View Work
            <ArrowRight className="ml-2" size={18} />
          </Button>
          <Button variant="secondary" size="default" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Contact Me
          </Button>
          <Button variant="ghost" size="sm" href="/resume.pdf">
            <Download className="mr-2" size={16} /> Download Resume
          </Button>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">{techBadges}</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f172a]/90 p-6 shadow-soft"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.14),transparent_18%),radial-gradient(circle_at_bottom,rgba(14,165,233,0.08),transparent_16%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.18),transparent_22%)]" />
        <div className="absolute inset-0 bg-grid-mask" />
        <div className="relative z-10 h-[520px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#020617]/90">
          <Canvas camera={{ position: [0, 1.6, 4], fov: 35 }} onPointerMove={(event) => {
            const x = (event.clientX / window.innerWidth) * 2 - 1;
            const y = -(event.clientY / window.innerHeight) * 2 + 1;
            setPointer([x, y]);
          }}>
            <ambientLight intensity={0.35} />
            <spotLight position={[0, 4, 4]} angle={0.35} intensity={2.2} penumbra={0.5} castShadow />
            <pointLight position={[-3, 2, -2]} intensity={0.6} color="#7C3AED" />
            <pointLight position={[3, 1, -3]} intensity={0.35} color="#38bdf8" />
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, 0]}>
              <ringGeometry args={[1.8, 2.6, 64]} />
              <meshStandardMaterial color="#7c3aed" transparent opacity={0.08} side={2} />
            </mesh>
            <mesh position={[0, -1.7, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[12, 12]} />
              <meshStandardMaterial color="#020617" transparent opacity={0.5} />
            </mesh>
            <AvatarModel pointer={pointer} />
            {floatingIcons.map((item, index) => (
              <FloatingIcon key={item.label} {...item} index={index} />
            ))}
            <Loader />
          </Canvas>
        </div>
      </motion.div>
    </section>
  );
}
