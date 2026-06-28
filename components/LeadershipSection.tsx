'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Card } from './ui/Card';

const leadership = [
  {
    title: 'Theatre',
    role: 'Actor and Performer',
    description:
      'Performed in over 50 productions, contributed to scriptwriting, and developed strong communication and collaboration skills.',
  },
  {
    title: 'NCC',
    role: 'B Certificate Holder',
    description:
      'Built leadership, discipline, teamwork, and resilience through structured training, drills, and public-facing exercises.',
  },
];

export function LeadershipSection() {
  return (
    <section id="leadership">
      <SectionHeading title="Beyond Code" subtitle="Leadership and human-centered growth." id="leadership" />
      <div className="grid gap-6 lg:grid-cols-2">
        {leadership.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
          >
            <Card className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-[#7C3AED]">{item.title}</p>
                  <h3 className="text-2xl font-semibold text-white">{item.role}</h3>
                </div>
                <div className="h-12 w-12 rounded-3xl bg-white/5" />
              </div>
              <p className="text-[#d4d4d8]">{item.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
