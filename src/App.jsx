import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { CustomCursor } from './components/layout/CustomCursor';
import { ParticlesBackground } from './components/ui/ParticlesBackground';

import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Education } from './components/sections/Education';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';

import { Certifications } from './components/sections/Certifications';

import { CodingProfiles } from './components/sections/CodingProfiles';
import { Resume } from './components/sections/Resume';
import { Contact } from './components/sections/Contact';

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#0a0d14] text-slate-100 selection:bg-indigo-500 selection:text-white transition-colors duration-300 font-sans">
        {/* Ambient Canvas Particles */}
        <ParticlesBackground />

        {/* Global Progress & Custom Cursor */}
        <ScrollProgress />
        <CustomCursor />

        {/* Navigation Header */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative z-10 space-y-0">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          
          <Certifications />
          
          <CodingProfiles />
          <Resume />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}
