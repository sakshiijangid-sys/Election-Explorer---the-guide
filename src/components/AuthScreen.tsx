import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Vote, Clock } from 'lucide-react';
import { signInWithGoogle } from '../lib/firebase';

export function AuthScreen() {
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const handleLogin = async () => {
    if (signingIn) return;
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Login failed', error);
      const message = error instanceof Error ? error.message : 'Unable to sign in with Google.';
      setAuthError(message);
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#18181B] flex flex-col">
      {/* Three-Zone Top Bar */}
      <header className="w-full border-b border-[#DDD6C9]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
          <span className="font-serif text-xl font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0">
            Election Explorer
          </span>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]" aria-label="Overview sections">
            <a href="#exhibition-pillars" className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0">
              Curriculum
            </a>
            <a href="#exhibition-pillars" className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0">
              Ballot Booth
            </a>
            <a href="#exhibition-pillars" className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0">
              Chronicle
            </a>
            <a href="#civic-method" className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0">
              Methodology
            </a>
          </nav>
          <button
            type="button"
            onClick={handleLogin}
            disabled={signingIn}
            className="px-4 py-2 text-xs font-semibold bg-[#1D3557] text-[#F7F4EE] hover:bg-[#162944] transition-colors rounded-sm whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            {signingIn ? 'Signing in...' : 'Sign In'}
          </button>
        </div>
      </header>

      {/* Asymmetric 7/5 Split Exhibition Hero */}
      <main className="flex-1 max-w-[1320px] w-full mx-auto px-6 md:px-10 py-10 md:py-16 space-y-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2 space-y-10"
          >
            <div className="space-y-6">
              <p className="text-xs font-mono tracking-wider text-[#57534E]">
                Civic Monograph · Non-Partisan · Interactive Archive
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#18181B] leading-[1.08] max-w-2xl">
                Master the quiet architecture of your{' '}
                <span className="italic text-[#C84B31]">vote.</span>
              </h1>

              <p className="text-base md:text-lg text-[#57534E] leading-relaxed max-w-xl">
                An interactive civic studio crafted for visual learners. Journey through six
                progressive stages, step inside a simulated polling booth, and trace the full
                chronicle of a democratic election.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-6">
                <button
                  id="login-button"
                  type="button"
                  onClick={handleLogin}
                  disabled={signingIn}
                  className="bg-[#1D3557] text-[#F7F4EE] font-semibold text-sm px-7 py-3.5 rounded-sm inline-flex items-center gap-3 hover:bg-[#162944] transition-colors duration-150 whitespace-nowrap shrink-0 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3557]"
                >
                  <span>{signingIn ? 'Connecting with Google...' : 'Sign in with Google'}</span>
                  <ArrowRight size={16} />
                </button>
                <span className="text-xs text-[#57534E]">
                  Progress and earned honors sync automatically.
                </span>
              </div>

              {authError && (
                <p className="text-sm font-medium text-[#C84B31] max-w-lg" role="alert">
                  {authError}
                </p>
              )}

              {/* Editorial Index Strip */}
              <div className="pt-8 border-t border-[#DDD6C9] grid grid-cols-3 gap-6">
                <div>
                  <p className="font-mono text-xs text-[#C84B31] tabular-nums">01</p>
                  <p className="font-serif text-base font-semibold text-[#18181B] mt-1">Six Stages</p>
                  <p className="text-xs text-[#57534E] mt-0.5">Curated civic lessons</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#1D3557] tabular-nums">02</p>
                  <p className="font-serif text-base font-semibold text-[#18181B] mt-1">Ballot Booth</p>
                  <p className="text-xs text-[#57534E] mt-0.5">Guided voting simulation</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#2D6A4F] tabular-nums">03</p>
                  <p className="font-serif text-base font-semibold text-[#18181B] mt-1">Chronicle</p>
                  <p className="text-xs text-[#57534E] mt-0.5">Six election phases</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Framed Lithograph Print */}
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="flex-1 bg-[#EDE8DE] border border-[#DDD6C9] p-3 flex flex-col">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_civic_artwork_1795366355671.jpg"
                  alt="Modernist risograph print depicting a ballot scroll, civic arch, and voting hand"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full min-h-[360px] lg:min-h-[480px] object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[360px] bg-gradient-to-br from-[#1D3557]/15 via-[#F7F4EE] to-[#C84B31]/15 flex flex-col items-center justify-center p-8 text-center">
                  <Vote size={40} className="text-[#1D3557] mb-3" />
                  <p className="font-serif text-lg text-[#18181B]">Plate I · The Civic Ballot</p>
                </div>
              )}
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between text-xs text-[#57534E] font-serif italic">
              <span>Fig. 01 — The Civic Ballot, Risograph Study</span>
              <span className="font-mono not-italic text-[11px] tabular-nums">2026 Ed.</span>
            </figcaption>
          </motion.figure>
        </section>

        {/* Three Exhibition Pillars */}
        <section id="exhibition-pillars" className="pt-10 border-t border-[#DDD6C9]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4 space-y-2">
              <p className="font-mono text-xs text-[#57534E]">Exhibition Wing</p>
              <h2 className="font-serif text-2xl font-semibold text-[#18181B]">
                Three ways to explore democracy
              </h2>
            </div>

            <div id="civic-method" className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white border border-[#DDD6C9] p-6 space-y-3">
                <BookOpen size={18} className="text-[#1D3557]" />
                <h3 className="font-serif text-lg font-semibold text-[#18181B]">Guided Lessons</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Short, objective readings paired with interactive knowledge checks and milestone honors.
                </p>
              </div>
              <div className="bg-white border border-[#DDD6C9] p-6 space-y-3 sm:translate-y-4">
                <Vote size={18} className="text-[#C84B31]" />
                <h3 className="font-serif text-lg font-semibold text-[#18181B]">Polling Simulator</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Step through voter verification, indelible ink marking, and secret ballot casting.
                </p>
              </div>
              <div className="bg-white border border-[#DDD6C9] p-6 space-y-3">
                <Clock size={18} className="text-[#2D6A4F]" />
                <h3 className="font-serif text-lg font-semibold text-[#18181B]">Election Chronicle</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Follow every operational phase from official gazetting to final certificate issuance.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DDD6C9] py-6 px-6 md:px-10">
        <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#57534E]">
          <p>© 2026 Election Explorer · Built for Non-Partisan Civics Education</p>
          <p className="font-mono">Archival Interactive Edition</p>
        </div>
      </footer>
    </div>
  );
}
