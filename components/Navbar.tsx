'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

const sections = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [active, setActive] = useState('About');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scroll = window.scrollY + 120;
      const currentSection = sections.reduce((current, section) => {
        const element = document.querySelector(section.href);
        if (element && element instanceof HTMLElement && element.offsetTop <= scroll) {
          return section.label;
        }
        return current;
      }, 'About');
      setActive(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) setOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = useMemo(
    () =>
      sections.map((section) => (
        <a
          key={section.label}
          href={section.href}
          className={cn(
            'rounded-full px-3 py-2 text-sm transition-colors duration-200',
            active === section.label ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white'
          )}
          onClick={() => setOpen(false)}
        >
          {section.label}
        </a>
      )),
    [active]
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090B]/80 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between gap-6 px-2 py-4 lg:px-0">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
            <span className="text-xl font-semibold text-white">AR</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#7C3AED]">Aniket Raj</p>
            <p className="text-sm text-[#A1A1AA]">Kotlin Full Stack Engineer</p>
          </div>
        </div>
        <nav className="hidden items-center gap-2 lg:flex">{navLinks}</nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-white/20 lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="lg:hidden"
          >
            <div className="mx-auto flex max-w-md flex-col gap-3 rounded-3xl border border-white/10 bg-[#111827]/95 p-5 shadow-soft backdrop-blur-2xl">
              {navLinks}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
