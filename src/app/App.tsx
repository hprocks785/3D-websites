import { Toaster } from "sonner";
import { CarView } from "./components/CarView";
import { FloatingNav } from "./components/FloatingNav";
import { AboutEducationSection } from "./components/AboutEducationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { LeadershipSection } from "./components/LeadershipSection";
import { ContactSection } from "./components/ContactSection";

export default function App() {
  return (
    <div className="w-full bg-[#0a0a0a] scroll-smooth">
      <FloatingNav />

      {/* Sticky 3D Car Hero */}
      <div className="h-screen w-full sticky top-0 z-0 overflow-hidden">
        <CarView />
      </div>

      {/* Scrollable Portfolio Sections */}
      <main className="relative z-10 bg-[#0a0a0a] shadow-[0_-50px_100px_rgba(0,0,0,0.9)]">
        <AboutEducationSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <LeadershipSection />
        <ContactSection />
      </main>

      <Toaster position="bottom-right" expand={false} richColors />
    </div>
  );
}
