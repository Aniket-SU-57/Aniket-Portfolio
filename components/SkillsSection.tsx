'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import type { IconType } from 'react-icons';
import { SiAndroid, SiAmazonaws, SiFirebase, SiFastapi, SiJetpackcompose, SiKotlin } from 'react-icons/si';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';

const skills: {
  id: string;
  title: string;
  description: string;
  level: string;
  icon: IconType;
  projects: string[];
  screen: {
    title: string;
    subtitle: string;
    points: string[];
    accent: string;
  };
}[] = [
  {
    id: 'kotlin',
    title: 'Kotlin',
    description: 'Build native Android products with concise, type-safe backend integration.',
    level: 'Expert',
    icon: SiKotlin,
    projects: ['ParseAI', 'MediConnect', 'Sangeet Panda'],
    screen: {
      title: 'Android Hub',
      subtitle: 'A polished Kotlin dashboard with card-based insights.',
      points: ['Launch-ready app flows', 'Strong architecture', 'Modern mobile patterns'],
      accent: 'Kotlin',
    },
  },
  {
    id: 'compose',
    title: 'Jetpack Compose',
    description: 'Design fluid, high-fidelity UI experiences for modern Android users.',
    level: 'Advanced',
    icon: SiJetpackcompose,
    projects: ['ParseAI', 'MediConnect'],
    screen: {
      title: 'Compose UI',
      subtitle: 'Gesture-friendly layouts with animated surface cards.',
      points: ['Responsive components', 'Smooth state transitions', 'High visual polish'],
      accent: 'Compose',
    },
  },
  {
    id: 'fastapi',
    title: 'FastAPI',
    description: 'Ship robust backend services with type-safe APIs and fast developer velocity.',
    level: 'Advanced',
    icon: SiFastapi,
    projects: ['ParseAI', 'MediConnect'],
    screen: {
      title: 'API Dashboard',
      subtitle: 'Live endpoint metrics, auth status, and schema insights.',
      points: ['Real-time monitoring', 'JWT / OAuth flows', 'Fast CRUD routing'],
      accent: 'API',
    },
  },
  {
    id: 'firebase',
    title: 'Firebase',
    description: 'Secure authentication, realtime sync, and serverless workflows for mobile products.',
    level: 'Expert',
    icon: SiFirebase,
    projects: ['MediConnect', 'NGO Connect'],
    screen: {
      title: 'Auth & Database',
      subtitle: 'Firestore rules, auth states, and sync health at a glance.',
      points: ['Realtime sync', 'Secure auth flows', 'Production-safe storage'],
      accent: 'Firebase',
    },
  },
  {
    id: 'aws',
    title: 'AWS',
    description: 'Orchestrate cloud services, deploy backend assets, and scale with confidence.',
    level: 'Intermediate',
    icon: SiAmazonaws,
    projects: ['ParseAI'],
    screen: {
      title: 'Cloud Console',
      subtitle: 'Service usage, logs, and deployment status in a premium panel.',
      points: ['Managed compute', 'Secure access', 'Performance insights'],
      accent: 'AWS',
    },
  },
];

export function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const activeSkill = skills[activeIndex];

  const handleNext = () => setActiveIndex((current) => (current + 1) % skills.length);
  const handlePrev = () => setActiveIndex((current) => (current - 1 + skills.length) % skills.length);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        handleNext();
      }
      if (event.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const cardStack = useMemo(
    () =>
      skills.map((skill, index) => {
        const offset = index - activeIndex;
        const isActive = index === activeIndex;
        const depth = Math.abs(offset);
        return (
          <motion.button
            key={skill.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            drag={isActive ? 'x' : false}
            dragConstraints={{ left: -140, right: 140 }}
            dragElastic={0.18}
            dragMomentum={false}
            onDragEnd={(_, info) => {
              if (info.offset.x > 120) {
                handlePrev();
              }
              if (info.offset.x < -120) {
                handleNext();
              }
            }}
            whileHover={isActive ? { y: -6, scale: 1.01 } : undefined}
            whileTap={isActive ? { scale: 0.98 } : undefined}
            animate={{
              x: offset * 16,
              y: depth * 14,
              scale: isActive ? 1 : 0.94,
              rotate: offset * 2.5,
              opacity: 1 - depth * 0.1,
            }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            className={`pointer-events-auto absolute left-0 top-0 h-[280px] w-full rounded-[2rem] border border-white/10 bg-[#0f172a]/95 p-6 text-left shadow-soft backdrop-blur-xl ${
              isActive ? 'ring-1 ring-[#7C3AED]/50' : 'cursor-pointer'
            }`}
            style={{ zIndex: skills.length - depth }}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-3xl bg-white/10 text-[#7C3AED] shadow-soft">
                <skill.icon className="h-7 w-7" />
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.32em] text-[#94a3b8]">
                {skill.level}
              </span>
            </div>
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#94a3b8]">{skill.title}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{skill.title}</h3>
              </div>
              <p className="text-sm leading-7 text-[#cbd5e1]">{skill.description}</p>
              <div className="grid gap-2 text-sm text-[#cbd5e1]">
                {skill.projects.map((project) => (
                  <span key={project} className="inline-flex rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                    {project}
                  </span>
                ))}
              </div>
            </div>
          </motion.button>
        );
      }),
    [activeIndex],
  );

  return (
    <section className="relative" id="skills">
      <SectionHeading title="Tech Stack" subtitle="An interactive skill stack for premium Android product delivery." id="skills" />
      <div className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr] xl:items-start">
        <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0f172a]/90 p-8 shadow-soft">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.14),transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.22))]" />
          <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(90deg,rgba(255,255,255,0.02),transparent,rgba(255,255,255,0.02))]" />
          <div className="relative h-[340px] w-full overflow-hidden">
            <div className="absolute inset-0 rounded-[3rem] bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.12),transparent_45%)]" />
            <div className="absolute left-1/2 top-1/4 h-48 w-48 -translate-x-1/2 rounded-full bg-white/5 opacity-60 blur-3xl" />
            <div className="absolute inset-x-0 top-24 mx-auto h-0.5 w-4/5 rounded-full bg-white/5 opacity-60" />
            <div className="absolute inset-x-0 top-32 mx-auto h-0.5 w-3/4 rounded-full bg-white/5 opacity-40" />
            <div className="relative h-full w-full">{cardStack}</div>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <Button variant="secondary" size="default" onClick={handlePrev}>
              Previous
            </Button>
            <Button variant="secondary" size="default" onClick={handleNext}>
              Next
            </Button>
            <span className="ml-auto text-sm text-[#94a3b8]">Use arrow keys to navigate</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#111827]/90 p-6 shadow-soft"
        >
          <div className="absolute inset-x-0 top-0 h-20 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.16),transparent_60%)]" />
          <div className="relative rounded-[2.5rem] border border-white/10 bg-[#020617]/95 p-6 shadow-inner">
            <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.32em] text-[#94a3b8]">
              <span>{activeSkill.screen.accent}</span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-[#dbeafe]">Live view</span>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#08101f] to-[#02050b] p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-[#94a3b8]">{activeSkill.title}</p>
                  <h3 className="mt-3 text-3xl font-semibold text-white">{activeSkill.screen.title}</h3>
                </div>
                <div className="rounded-3xl bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-[#94a3b8]">
                  {activeSkill.level}
                </div>
              </div>
              <p className="max-w-xl text-sm leading-7 text-[#cbd5e1]">{activeSkill.screen.subtitle}</p>
              <div className="mt-8 grid gap-4">
                {activeSkill.screen.points.map((point) => (
                  <div key={point} className="rounded-[1.75rem] border border-white/10 bg-[#0b1627]/95 p-4 text-sm text-[#d1d5db] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                    {point}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-3">
              <div className="grid gap-2">
                <p className="text-xs uppercase tracking-[0.35em] text-[#94a3b8]">Active skill</p>
                <p className="text-sm text-[#cbd5e1]">{activeSkill.projects.join(', ')}</p>
              </div>
              <Button variant="primary" size="default" onClick={() => setActiveIndex((current) => (current + 1) % skills.length)}>
                Explore {skills[(activeIndex + 1) % skills.length].title}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
