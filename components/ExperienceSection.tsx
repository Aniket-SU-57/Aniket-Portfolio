'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';

const history = [
  {
    year: '2025',
    role: 'Android Developer Intern',
    company: 'Code Flare Labs',
    highlights: [
      'Built a cupcake customization application using interactive 3D cake experiences.',
      'Improved personalization with customer-specific product flows.',
      'Enhanced engagement through immersive UI interactions.',
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience">
      <SectionHeading title="Experience" subtitle="Selected milestones in my engineering journey." id="experience" />
      <div className="space-y-6">
        {history.map((item, index) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.08 }}
            className="relative rounded-[2rem] border border-white/10 bg-surface/90 p-6 shadow-soft"
          >
            <span className="absolute left-0 top-6 h-24 w-1 rounded-full bg-gradient-to-b from-[#7C3AED] to-[#06B6D4]" />
            <div className="ml-6 space-y-3">
              <div className="flex flex-wrap items-center gap-4 text-sm text-[#a1a1aa]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-[#7C3AED]">{item.year}</span>
                <div>
                  <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                  <p className="text-[#cbd5e1]">{item.company}</p>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-[#d4d4d8]">
                {item.highlights.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#7C3AED]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
