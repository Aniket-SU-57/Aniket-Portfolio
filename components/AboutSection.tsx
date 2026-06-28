'use client';

import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { Pill } from './ui/Pill';

const focusAreas = ['Android Apps', 'Backend Systems', 'Release Automation'];

export function AboutSection() {
  return (
    <section className="relative" id="about">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <div className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-surface/90 p-6 shadow-soft lg:p-10">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1">
              <p className="text-sm uppercase tracking-[0.3em] text-[#7C3AED]">About Me</p>
              <h2 className="text-3xl font-semibold text-white">Android products built for launch.</h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#a1a1aa]">
              <span className="h-2 w-2 rounded-full bg-[#f87171]" />
              <span className="h-2 w-2 rounded-full bg-[#fbbf24]" />
              <span className="h-2 w-2 rounded-full bg-[#34d399]" />
            </div>
          </div>
          <Card className="bg-[#0f172a]/90 border-white/5 p-6">
            <div className="mb-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-white/60">
                <span>AboutMe.kt</span>
              </div>
            </div>
            <div className="space-y-4 text-sm leading-7 text-[#d4d4d8] sm:text-base">
              <p>
                I build Android products that move from prototype to production with clean Kotlin architecture, polished Compose interfaces, and reliable backend services.
              </p>
              <p>
                My work is centered on shipping product-first mobile experiences, designing workflows that scale, and making every screen feel fast and intentional.
              </p>
              <p>
                I bring together Android, Firebase, and server-side systems so teams can launch high-quality applications with confidence.
              </p>
            </div>
          </Card>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area) => (
              <Pill key={area} className="w-fit" active>
                {area}
              </Pill>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
