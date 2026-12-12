/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AtmosphericBackground } from './components/AtmosphericBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SectionDivider } from './components/SectionDivider';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#060509] text-zinc-100">
      <AtmosphericBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <SectionDivider />
          <AboutSection />
          <SectionDivider />
          <SkillsSection />
          <SectionDivider />
          <ProjectsSection />
          <SectionDivider />
          <EducationSection />
          <SectionDivider />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
