'use client';

import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

const projects = [
  {
    title: 'ParseAI',
    subtitle: 'AI-powered resume extraction for Android professionals.',
    tech: ['Kotlin', 'Jetpack Compose', 'FastAPI', 'Firestore'],
    slug: 'parseai',
    github: 'https://github.com/Aniket-SU-57/parseai',
    screens: [
      {
        title: 'Dashboard',
        subtitle: 'Review parsed resumes instantly.',
        accent: 'AI',
        details: ['Data extracted from PDF, camera, and shared files.', 'Confidence score and structured field output.'],
      },
      {
        title: 'Candidate View',
        subtitle: 'Tap into clean contact, skills, and experience cards.',
        accent: 'Structure',
        details: ['Resume sections rendered as ready-to-use data.', 'Fast search and copy workflows for hiring teams.'],
      },
      {
        title: 'Export',
        subtitle: 'Send summaries directly to recruiter workflows.',
        accent: 'Deliver',
        details: ['Export to JSON, CSV, or shared link.', 'Deploy-ready integration with ATS systems.'],
      },
    ],
    bullets: [
      'Resume data is transformed into structured Android-friendly objects.',
      'Compose UI surfaces parsed fields with AI confidence highlights.',
      'FastAPI backend handles extraction, validation, and storage.',
      'Result: hiring workflows become predictable and fast.',
    ],
  },
  {
    title: 'MediConnect',
    subtitle: 'Healthcare messaging and appointment flows for mobile teams.',
    tech: ['Kotlin', 'Firebase', 'Jetpack Compose'],
    slug: 'mediconnect',
    github: 'https://github.com/Aniket-SU-57/mediconnect',
    screens: [
      {
        title: 'Patient Feed',
        subtitle: 'Real-time appointments and messages in one place.',
        accent: 'Sync',
        details: ['Secure patient timelines with Firestore streaming.', 'Fast access to upcoming visits and status updates.'],
      },
      {
        title: 'Book Visit',
        subtitle: 'Schedule care with instant availability checks.',
        accent: 'Flow',
        details: ['Date/time selection, provider details, and confirmation flow.', 'Mobile-first UI optimized for quick patient actions.'],
      },
      {
        title: 'Secure Chat',
        subtitle: 'Encrypted messages between doctors and users.',
        accent: 'Safe',
        details: ['Compose chat bubbles, attachments, and activity indicators.', 'Patient privacy backed by Firebase rules.'],
      },
    ],
    bullets: [
      'Mobile app designed for appointment booking and health messaging.',
      'Firebase authentication and Firestore sync keep data aligned.',
      'Compose screens prioritize clarity and speed for patient flows.',
      'Delivered a production-ready healthcare experience prototype.',
    ],
  },
  {
    title: 'Sangeet Panda',
    subtitle: 'Personalized music discovery with intelligent playlists.',
    tech: ['Kotlin', 'Jetpack Compose', 'API Integration'],
    slug: 'sangeet-panda',
    github: 'https://github.com/Aniket-SU-57/sangeet-panda',
    screens: [
      {
        title: 'Home',
        subtitle: 'Curated playlists based on listening mood.',
        accent: 'Discover',
        details: ['Recommendations change with usage patterns.', 'Clean app layout with expressive cards.'],
      },
      {
        title: 'Now Playing',
        subtitle: 'Fast player controls and queue management.',
        accent: 'Listen',
        details: ['Smooth playback state and album art focus.', 'Swipe gestures for track actions and details.'],
      },
      {
        title: 'Profile',
        subtitle: 'Track listening habits and favorites.',
        accent: 'Personal',
        details: ['Saved playlists, history, and preference signals.', 'Mobile UX built for discovery and retention.'],
      },
    ],
    bullets: [
      'Designed a premium Android music experience with Compose.',
      'Intelligent playlist flows and rapid state transitions.',
      'Component-driven UI optimized for expressive mobile screens.',
      'Focused on polished interactions and retention metrics.',
    ],
  },
  {
    title: 'NGO Connect',
    subtitle: 'Volunteer collaboration platform for nonprofits.',
    tech: ['Kotlin', 'Firebase', 'Firestore'],
    slug: 'ngo-connect',
    github: 'https://github.com/Aniket-SU-57/ngo-connect',
    screens: [
      {
        title: 'Home',
        subtitle: 'Browse active opportunities quickly.',
        accent: 'Engage',
        details: ['Volunteer tasks surfaced with clear mission context.', 'Fast filters for location and interest.'],
      },
      {
        title: 'Project',
        subtitle: 'Collaborator updates and event details.',
        accent: 'Coordinate',
        details: ['Real-time Firestore updates for team activity.', 'Secure volunteer onboarding and role status.'],
      },
      {
        title: 'Messages',
        subtitle: 'Connect with organizers in one place.',
        accent: 'Connect',
        details: ['In-app chat with notifications and status badges.', 'Simple, accessible mobile communication.'],
      },
    ],
    bullets: [
      'Delivered a nonprofit app for volunteer discovery and coordination.',
      'Firestore real-time feeds for live event updates.',
      'Compose-first mobile design for clarity and action.',
      'Built with privacy-aware role management and sync patterns.',
    ],
  },
];

type ProjectView = 'demo' | 'caseStudy';

function PhonePreview({ project, screenIndex }: { project: typeof projects[number]; screenIndex: number }) {
  const screen = project.screens[screenIndex];
  return (
    <motion.div
      whileHover={{ rotateX: -4, rotateY: 6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      className="relative mx-auto w-full"
    >
      <div className="absolute inset-x-0 top-6 mx-auto h-2 w-24 rounded-full bg-white/15 blur-xl" />
      <div className="absolute inset-x-0 bottom-8 mx-auto h-8 w-40 rounded-full bg-[#0f172a]/90 shadow-[0_30px_80px_rgba(15,23,42,0.45)]" />
      <div className="relative rounded-[3rem] border border-white/10 bg-[#0f172a]/95 px-4 pb-5 pt-8 shadow-[0_35px_90px_rgba(15,23,42,0.4)]">
        <div className="absolute inset-x-0 top-4 mx-auto flex h-5 w-24 items-center justify-center rounded-full bg-white/10 backdrop-blur-xl text-[11px] uppercase tracking-[0.4em] text-[#cbd5e1]">
          Dynamic Island
        </div>
        <div className="mt-8 overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#020617]/95 p-5 shadow-inner shadow-white/5">
          <div className="relative h-[420px] overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#101827] via-[#070b14] to-[#02050b] px-5 py-6 text-white">
            <div className="absolute inset-x-0 top-0 h-20 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_70%)]" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.28))]" />
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-[#8b94a6]">
              <span>{screen.accent}</span>
              <span className="rounded-full bg-white/5 px-2 py-1 text-[#dbeafe]">Live</span>
            </div>
            <div className="mt-6 space-y-4">
              <h4 className="text-xl font-semibold text-white">{screen.title}</h4>
              <p className="max-w-[85%] text-sm leading-7 text-[#cbd5e1]">{screen.subtitle}</p>
              <div className="grid gap-3 pt-3">
                {screen.details.map((detail) => (
                  <div key={detail} className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#cbd5e1]">
                    {detail}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<typeof projects[number] | null>(null);
  const [activeView, setActiveView] = useState<ProjectView>('demo');
  const [activeScreen, setActiveScreen] = useState(0);
  const [selectedScreens, setSelectedScreens] = useState<Record<string, number>>(
    () => Object.fromEntries(projects.map((project) => [project.slug, 0]))
  );

  const openModal = (project: typeof projects[number], view: ProjectView) => {
    setActiveProject(project);
    setActiveView(view);
    setActiveScreen(0);
  };

  const closeModal = () => {
    setActiveProject(null);
    setActiveScreen(0);
  };

  const changeScreen = (direction: 1 | -1) => {
    if (!activeProject) return;
    setActiveScreen((current) => {
      const next = current + direction;
      if (next < 0) return 0;
      if (next >= activeProject.screens.length) return activeProject.screens.length - 1;
      return next;
    });
  };

  return (
    <section id="projects">
      <SectionHeading title="Featured Work" subtitle="Android apps shown inside premium phone previews." id="projects" />
      <div className="grid gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.08 }}
          >
            <Card className="overflow-hidden border-white/10 bg-[#0f172a]/85 p-6">
              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div className="space-y-5">
                  <div className="space-y-3">
                    <p className="text-sm uppercase tracking-[0.32em] text-[#7C3AED]">Featured project</p>
                    <h3 className="text-3xl font-semibold text-white">{project.title}</h3>
                    <p className="max-w-xl text-[#d4d4d8]">{project.subtitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tool) => (
                      <span key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#e5e7eb]">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div className="grid gap-3 rounded-[2rem] border border-white/10 bg-[#020617]/90 p-5 text-sm text-[#cbd5e1]">
                    {project.bullets.map((bullet) => (
                      <p key={bullet}>• {bullet}</p>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary" size="default" onClick={() => openModal(project, 'demo')}>
                      Live Demo
                    </Button>
                    <Button variant="secondary" size="default" href={project.github} target="_blank" rel="noreferrer">
                      GitHub
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => openModal(project, 'caseStudy')}>
                      Case Study
                    </Button>
                  </div>
                </div>
                <div className="relative mx-auto w-full max-w-[320px]">
                  <div className="overflow-hidden rounded-[3rem] border border-white/10 bg-[#111827]/95 p-4 shadow-soft">
                    <div className="mb-4 flex items-center justify-between rounded-3xl bg-white/5 px-3 py-2 text-xs text-[#94a3b8]">
                      <span>{project.screens[selectedScreens[project.slug] ?? 0].title}</span>
                      <span className="rounded-full bg-[#7C3AED]/10 px-2 py-1 text-[#7C3AED]">Live</span>
                    </div>
                    <div className="rounded-[2rem] bg-[#020617]/95 p-4">
                      <PhonePreview project={project} screenIndex={selectedScreens[project.slug] ?? 0} />
                      <div className="mt-4 grid gap-2 sm:grid-cols-3">
                        {project.screens.map((screen, screenIdx) => (
                          <button
                            key={screen.title}
                            type="button"
                            onClick={() => setSelectedScreens((current) => ({ ...current, [project.slug]: screenIdx }))}
                            className={`rounded-3xl border px-3 py-2 text-left text-xs uppercase tracking-[0.24em] transition ${
                              screenIdx === (selectedScreens[project.slug] ?? 0)
                                ? 'border-[#7C3AED] bg-[#7C3AED]/10 text-white'
                                : 'border-white/10 bg-white/5 text-[#94a3b8] hover:border-[#7c3aed]/40 hover:bg-white/10'
                            }`}
                          >
                            {screen.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {activeProject ? (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-black/70 px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1220]/95 p-6 shadow-soft backdrop-blur-xl"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-[#7C3AED]">Live demo</p>
                <h3 className="mt-2 text-3xl font-semibold text-white">{activeProject.title}</h3>
                <p className="mt-2 max-w-2xl text-[#cbd5e1]">{activeProject.subtitle}</p>
              </div>
              <button
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10"
                type="button"
                onClick={closeModal}
              >
                Close
              </button>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-[#020617]/95 p-6">
                <div className="flex gap-3 rounded-3xl bg-white/5 p-4 text-xs uppercase tracking-[0.28em] text-[#94a3b8]">
                  <button
                    type="button"
                    className={`rounded-full px-3 py-2 ${activeView === 'demo' ? 'bg-[#7C3AED]/20 text-white' : 'bg-transparent text-[#94a3b8]'}`}
                    onClick={() => setActiveView('demo')}
                  >
                    Demo
                  </button>
                  <button
                    type="button"
                    className={`rounded-full px-3 py-2 ${activeView === 'caseStudy' ? 'bg-[#7C3AED]/20 text-white' : 'bg-transparent text-[#94a3b8]'}`}
                    onClick={() => setActiveView('caseStudy')}
                  >
                    Case Study
                  </button>
                </div>
                {activeView === 'demo' ? (
                  <div className="grid gap-4 lg:grid-cols-[0.95fr_0.55fr]">
                    <div className="rounded-[2rem] border border-white/10 bg-[#111827]/95 p-5 shadow-soft">
                      <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.28em] text-[#94a3b8]">
                        <span>{activeProject.screens[activeScreen].title}</span>
                        <span className="rounded-full bg-[#7C3AED]/10 px-2 py-1 text-[#7C3AED]">{activeProject.screens[activeScreen].accent}</span>
                      </div>
                      <div className="space-y-4 rounded-[1.75rem] bg-[#0f172a]/95 p-5">
                        <h4 className="text-lg font-semibold text-white">{activeProject.screens[activeScreen].subtitle}</h4>
                        <div className="space-y-2 text-sm text-[#cbd5e1]">
                          {activeProject.screens[activeScreen].details.map((detail) => (
                            <p key={detail}>• {detail}</p>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.24em] text-[#94a3b8]">
                        <span>{activeScreen + 1} / {activeProject.screens.length}</span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => changeScreen(-1)}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                            disabled={activeScreen === 0}
                          >
                            Prev
                          </button>
                          <button
                            type="button"
                            onClick={() => changeScreen(1)}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                            disabled={activeScreen === activeProject.screens.length - 1}
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-[2rem] border border-white/10 bg-[#111827]/95 p-5">
                      <p className="text-sm uppercase tracking-[0.28em] text-[#94a3b8]">Navigation</p>
                      <div className="mt-4 grid gap-3">
                        {activeProject.screens.map((screen, index) => (
                          <button
                            key={screen.title}
                            type="button"
                            onClick={() => setActiveScreen(index)}
                            className={`w-full rounded-3xl border px-4 py-3 text-left text-sm ${index === activeScreen ? 'border-[#7C3AED] bg-[#7C3AED]/10 text-white' : 'border-white/10 bg-white/5 text-[#cbd5e1]'}`}
                          >
                            {screen.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 rounded-[2rem] border border-white/10 bg-[#111827]/95 p-5">
                    <p className="text-sm uppercase tracking-[0.28em] text-[#94a3b8]">Case study details</p>
                    {activeProject.bullets.map((bullet) => (
                      <p key={bullet} className="text-sm text-[#cbd5e1]">• {bullet}</p>
                    ))}
                    <div className="grid gap-3 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 text-sm text-[#cbd5e1]">
                      {activeProject.tech.map((tool) => (
                        <span key={tool} className="inline-flex items-center rounded-full bg-[#0f172a]/90 px-3 py-2 text-xs uppercase tracking-[0.24em] text-[#94a3b8]">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-[#0f172a]/95 p-6">
                <div className="flex h-full flex-col gap-4 rounded-[1.75rem] bg-[#020617]/95 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#94a3b8]">Phone preview</p>
                  <div className="flex-1 rounded-[1.5rem] border border-white/10 bg-[#111827]/95 p-4">
                    <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.28em] text-[#94a3b8]">
                      <span>{activeProject.screens[activeScreen].title}</span>
                      <span className="rounded-full bg-[#7C3AED]/10 px-2 py-1 text-[#7C3AED]">Preview</span>
                    </div>
                    <div className="space-y-3 text-sm text-[#cbd5e1]">
                      <p>{activeProject.screens[activeScreen].subtitle}</p>
                      <div className="space-y-2">
                        {activeProject.screens[activeScreen].details.map((line) => (
                          <p key={line} className="rounded-2xl bg-white/5 px-3 py-2">{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10"
                >
                  Open on GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </section>
  );
}
