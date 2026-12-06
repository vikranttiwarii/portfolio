import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationContactSection } from './components/EducationContactSection';
import { Footer } from './components/Footer';
import { PrintableResume } from './components/PrintableResume';

export const App: React.FC = () => {
  const handleDownloadResume = () => {
    window.print();
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#070d19] dark:text-slate-100">
        <Navbar onDownloadResume={handleDownloadResume} />
        <main>
          <HeroSection onDownloadResume={handleDownloadResume} />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationContactSection />
        </main>
        <Footer />
        <PrintableResume />
      </div>
    </ThemeProvider>
  );
};

export default App;
