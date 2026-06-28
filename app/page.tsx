import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { LeadershipSection } from '../components/LeadershipSection';
import { ContactSection } from '../components/ContactSection';

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <div className="absolute inset-0 pointer-events-none bg-radial-glow" />
      <div className="container mx-auto relative flex min-h-screen flex-col gap-20 py-8">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <LeadershipSection />
        <ContactSection />
      </div>
    </main>
  );
}
