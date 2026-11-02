import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StatusBar } from './components/StatusBar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { MLPlayground } from './components/MLPlayground';
import { Projects } from './components/Projects';
import { EducationTimeline } from './components/EducationTimeline';
import { Contact } from './components/Contact';
import { InteractiveBackground } from './components/InteractiveBackground';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { sounds } from './utils/soundEffects';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isCommandOpen, setIsCommandOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);

  // Switch tab with audio feedback
  const handleSelectTab = (tab: string) => {
    setActiveTab(tab);
    sounds.playClick();
  };

  // Toggle sound effects
  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    sounds.enabled = nextState;
    if (nextState) {
      sounds.playSuccess();
    }
  };

  // Global Keyboard Shortcuts (1-7 for tabs, Ctrl+K for command menu)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is actively typing in an input or textarea
      const target = e.target as HTMLElement;
      const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
        return;
      }

      if (!isInput && !isCommandOpen && !isResumeOpen) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            handleSelectTab('overview');
            break;
          case '2':
            e.preventDefault();
            handleSelectTab('about');
            break;
          case '3':
            e.preventDefault();
            handleSelectTab('skills');
            break;
          case '4':
            e.preventDefault();
            handleSelectTab('ml-lab');
            break;
          case '5':
            e.preventDefault();
            handleSelectTab('projects');
            break;
          case '6':
            e.preventDefault();
            handleSelectTab('education');
            break;
          case '7':
            e.preventDefault();
            handleSelectTab('contact');
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandOpen, isResumeOpen]);

  return (
    <div className="h-screen w-screen max-h-screen max-w-full overflow-hidden flex flex-col bg-[#05070e] text-slate-100 select-none">
      
      {/* Dynamic Interactive Neural Particle Canvas */}
      <InteractiveBackground />

      {/* Top Header: Navigation Tabs & Controls */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenCommand={() => setIsCommandOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Main Workspace Body (Fixed Viewport Container) */}
      <main className="flex-1 min-h-0 overflow-hidden relative z-10 animate-fadeIn">
        {activeTab === 'overview' && (
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onSelectTab={handleSelectTab}
          />
        )}
        {activeTab === 'about' && (
          <About onSelectTab={handleSelectTab} />
        )}
        {activeTab === 'skills' && (
          <Skills />
        )}
        {activeTab === 'ml-lab' && (
          <MLPlayground />
        )}
        {activeTab === 'projects' && (
          <Projects onSelectTab={handleSelectTab} />
        )}
        {activeTab === 'education' && (
          <EducationTimeline />
        )}
        {activeTab === 'contact' && (
          <Contact />
        )}
      </main>

      {/* Fixed Bottom IDE Status Bar */}
      <StatusBar
        activeTab={activeTab}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenCommand={() => setIsCommandOpen(true)}
      />

      {/* Command Palette Modal (Ctrl + K) */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
        onSelectTab={handleSelectTab}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Printable / Downloadable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}

export default App;
