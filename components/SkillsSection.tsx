'use client';

import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  SiAndroid,
  SiAndroidstudio,
  SiAmazonaws,
  SiCplusplus,
  SiFirebase,
  SiFastapi,
  SiGithub,
  SiGit,
  SiGraphql,
  SiGooglecloud,  SiJetpackcompose,  SiKotlin,
  SiMongodb,
  SiMysql,
  SiOpenjdk,
  SiPostman,
  SiPython,
  SiVisualstudiocode,
} from 'react-icons/si';
import { SectionHeading } from './ui/SectionHeading';
import { Card } from './ui/Card';

const categories: {
  title: string;
  items: {
    name: string;
    icon: IconType;
    projects?: string[];
  }[];
}[] = [
  {
    title: 'Languages',
    items: [
      { name: 'Kotlin', icon: SiKotlin, projects: ['ParseAI', 'MediConnect', 'Sangeet Panda'] },
      { name: 'Java', icon: SiOpenjdk, projects: ['NGO Connect'] },
      { name: 'Python', icon: SiPython, projects: ['ParseAI'] },
      { name: 'C++', icon: SiCplusplus },
    ],
  },
  {
    title: 'Android',
    items: [
      { name: 'Jetpack Compose', icon: SiJetpackcompose, projects: ['ParseAI', 'MediConnect'] },
      { name: 'Android SDK', icon: SiAndroid, projects: ['NGO Connect'] },
      { name: 'MVVM', icon: SiAndroidstudio },
      { name: 'Coroutines', icon: SiAndroidstudio },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'FastAPI', icon: SiFastapi, projects: ['ParseAI', 'MediConnect'] },
      { name: 'REST APIs', icon: SiGraphql, projects: ['ParseAI', 'MediConnect'] },
      { name: 'Firebase Auth', icon: SiFirebase, projects: ['MediConnect', 'NGO Connect'] },
      { name: 'GraphQL', icon: SiGraphql },
    ],
  },
  {
    title: 'Cloud',
    items: [
      { name: 'Firebase', icon: SiFirebase, projects: ['MediConnect', 'NGO Connect'] },
      { name: 'AWS', icon: SiAmazonaws },
      { name: 'Google Cloud', icon: SiGooglecloud },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'Firestore', icon: SiFirebase, projects: ['MediConnect', 'NGO Connect'] },
      { name: 'MongoDB', icon: SiMongodb, projects: ['ParseAI'] },
      { name: 'MySQL', icon: SiMysql },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Android Studio', icon: SiAndroidstudio },
      { name: 'VS Code', icon: SiVisualstudiocode },
      { name: 'Postman', icon: SiPostman },
    ],
  },
];

export function SkillsSection() {
  return (
    <section className="relative" id="skills">
      <SectionHeading title="Tech Stack" subtitle="Clean, product-focused skills for modern Android builds." id="skills" />
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {categories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <Card className="space-y-6 border-white/10 bg-[#0f172a]/85 p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm uppercase tracking-[0.3em] text-[#7C3AED]">{category.title}</p>
                <span className="text-xs text-[#94a3b8]">{category.items.length} cards</span>
              </div>
              <div className="grid gap-3">
                {category.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-4 transition hover:border-[#7C3AED]/40 hover:bg-white/10 hover:shadow-glow"
                    >
                      <div className="flex items-center gap-4">
                        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[#7C3AED] shadow-soft">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-white">{skill.name}</p>
                          {skill.projects ? (
                            <p className="truncate text-xs text-[#cbd5e1]">Used in {skill.projects.join(', ')}</p>
                          ) : (
                            <p className="text-xs text-[#94a3b8]">Core product skill</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
