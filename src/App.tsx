/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProvider, useUser } from './context/UserContext';
import { HomeSection } from './components/layout/HomeSection';
import { LearnSection } from './components/learning/LearnSection';
import { SimulatorFlow } from './components/simulator/SimulatorFlow';
import { TimelineExplorer } from './components/timeline/TimelineExplorer';
import { ProfileSection } from './components/layout/ProfileSection';
import { AuthScreen } from './components/AuthScreen';
import { motion, AnimatePresence } from 'motion/react';
import { Home, BookOpen, Vote, Clock, User as UserIcon } from 'lucide-react';

type SectionId = 'home' | 'learn' | 'simulator' | 'timeline' | 'profile';

const NAV_ITEMS: { id: SectionId; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'home', label: 'Overview', icon: Home },
  { id: 'learn', label: 'Curriculum', icon: BookOpen },
  { id: 'simulator', label: 'Simulator', icon: Vote },
  { id: 'timeline', label: 'Chronicle', icon: Clock },
  { id: 'profile', label: 'Profile', icon: UserIcon },
];

function AppContent() {
  const { user, loading } = useUser();
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F4EE] flex flex-col items-center justify-center p-8 text-center">
        <div className="max-w-sm space-y-5">
          <div className="w-12 h-12 mx-auto border border-[#1D3557]/25 flex items-center justify-center">
            <div className="w-4 h-4 bg-[#C84B31]" />
          </div>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#18181B]">
            Election Explorer
          </h1>
          <p className="font-mono text-xs tracking-wider text-[#57534E]">
            Loading civic archive
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  const handleSetSection = (section: string) => {
    if (
      section === 'home' ||
      section === 'learn' ||
      section === 'simulator' ||
      section === 'timeline' ||
      section === 'profile'
    ) {
      setActiveSection(section);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeSection setSection={handleSetSection} />;
      case 'learn':
        return <LearnSection />;
      case 'simulator':
        return <SimulatorFlow />;
      case 'timeline':
        return <TimelineExplorer />;
      case 'profile':
        return <ProfileSection />;
      default:
        return <HomeSection setSection={handleSetSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#18181B] flex flex-col">
      {/* Three-Zone Editorial Top Bar */}
      <header className="w-full border-b border-[#DDD6C9] bg-[#F7F4EE]/95 backdrop-blur-sm md:sticky md:top-0 z-40">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleSetSection('home')}
            className="font-serif text-xl font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3557]"
          >
            Election Explorer
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSetSection(item.id)}
                  className={`py-1.5 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3557] ${
                    isActive
                      ? 'border-[#C84B31] text-[#18181B] font-semibold'
                      : 'border-transparent text-[#57534E] hover:text-[#18181B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleSetSection(activeSection === 'simulator' ? 'learn' : 'simulator')}
              className="px-4 py-2 text-xs font-semibold bg-[#1D3557] text-[#F7F4EE] hover:bg-[#162944] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3557]"
            >
              {activeSection === 'simulator' ? 'Open Curriculum' : 'Enter Ballot Booth'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 pb-20 md:pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quiet Editorial Footer (Desktop) */}
      <footer className="hidden md:block border-t border-[#DDD6C9] bg-[#EDE8DE]/50">
        <div className="max-w-[1320px] mx-auto px-10 py-6 flex items-center justify-between text-xs text-[#57534E]">
          <span>Election Explorer · Civic Education Archive</span>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => handleSetSection('learn')} className="hover:text-[#18181B] transition-colors">
              Curriculum
            </button>
            <button type="button" onClick={() => handleSetSection('simulator')} className="hover:text-[#18181B] transition-colors">
              Ballot Simulator
            </button>
            <button type="button" onClick={() => handleSetSection('timeline')} className="hover:text-[#18181B] transition-colors">
              Chronicle
            </button>
          </div>
        </div>
      </footer>

      {/* Slim Mobile Navigation Bar (<= 52px, well under 15% mobile height cap) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 h-13 bg-[#F7F4EE]/95 backdrop-blur-md border-t border-[#DDD6C9] grid grid-cols-5 z-40"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSetSection(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                isActive ? 'text-[#C84B31]' : 'text-[#57534E]'
              }`}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}
