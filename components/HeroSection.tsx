'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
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

export function HeroSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState('');
  const [cursor, setCursor] = useState(true);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);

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
          I build polished Android products with Kotlin-first architecture, production-ready backend services, and launch workflow automation.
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
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#7C3AED]/25 to-transparent" />
        <div className="relative z-10 grid gap-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-[#94a3b8]">
              <span>~/workspace/android-portfolio</span>
              <span className="rounded-full bg-white/5 px-2 py-1 text-[#e2e8f0]">production</span>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-[#020617]/95 p-6">
            <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.28em] text-[#94a3b8]">
              <span>Terminal</span>
              <span className="rounded-full bg-[#7C3AED]/15 px-2 py-1 text-[#a5b4fc]">deploy</span>
            </div>
            <pre className="min-h-[230px] whitespace-pre-wrap font-mono text-sm leading-6 text-[#cbd5e1]">
              {terminalLines.map((line, index) => (
                <span key={`${line}-${index}`}>
                  {line}
                  {'\n'}
                </span>
              ))}
              <span className="inline-block h-5 w-2 rounded-full bg-white/80 animate-pulse" />
            </pre>
            <div className="mt-5 flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#cbd5e1]">
              <span>Release pipeline ready</span>
              <span className="rounded-full bg-[#3b82f6]/10 px-2 py-1 text-[#7C3AED]">Verified</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
