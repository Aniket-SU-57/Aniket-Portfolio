'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { ContactForm } from '../features/ContactForm';
import { Card } from './ui/Card';

const contactItems = [
  { label: 'Name', value: 'Aniket Raj' },
  { label: 'Email', value: 'araj07857@gmail.com' },
  { label: 'GitHub', value: 'github.com/Aniket-SU-57' },
  { label: 'LinkedIn', value: 'linkedin.com/in/aniket-raj' },
];

export function ContactSection() {
  return (
    <section id="contact">
      <SectionHeading title="Contact" subtitle="A modern Android Studio inspired form experience." id="contact" />
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <Card className="space-y-6">
            <div className="grid gap-2 rounded-3xl border border-white/10 bg-[#0f172a]/95 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-[#a1a1aa]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                </div>
                <span className="text-xs uppercase tracking-[0.28em] text-white/60">ContactFragment.kt</span>
              </div>
              <div className="space-y-4 text-sm text-[#d4d4d8]">
                <p className="font-medium text-white">Build a direct connection with product teams and hiring leaders.</p>
                <p>Use the form to send a message and experience a thoughtful interaction designed for technical audiences.</p>
              </div>
            </div>
            <div className="grid gap-3">
              {contactItems.map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm uppercase tracking-[0.22em] text-[#7C3AED]">{item.label}</p>
                  <p className="mt-2 text-base font-medium text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
