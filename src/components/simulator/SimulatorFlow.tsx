import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, UserCircle, Vote, Box, Search, PartyPopper, ArrowRight, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUser } from '../../context/UserContext';

const SIMULATOR_STEPS = [
  {
    id: 'intro',
    stepLabel: 'Briefing',
    title: 'Inside the Polling Station',
    description:
      'Step through a calm, non-partisan simulation of how a citizen verifies eligibility, receives an indelible mark, and casts a secret ballot.',
    icon: Vote,
    action: 'Begin Simulation',
  },
  {
    id: 'register',
    stepLabel: 'Verification',
    title: 'Step 01 — Electoral Roll Check',
    description:
      'Present your civic identification to the presiding officer so your name can be matched against the verified electoral register.',
    action: 'Verify Identity',
    icon: Search,
  },
  {
    id: 'booth',
    stepLabel: 'Inking',
    title: 'Step 02 — Indelible Ink & Entry',
    description:
      'An electoral official marks your finger with indelible ink to safeguard one-person-one-vote before granting private booth access.',
    action: 'Enter Private Booth',
    icon: UserCircle,
  },
  {
    id: 'choice',
    stepLabel: 'Ballot',
    title: 'Step 03 — Mark Your Ballot',
    description:
      'Inside the privacy screen, select one representative or choose None of the Above (NOTA). Your decision remains strictly confidential.',
    candidates: ['Eagle Party', 'Lion League', 'Dolphin Alliance', 'NOTA'],
    icon: Box,
    action: 'Cast Secret Ballot',
  },
  {
    id: 'complete',
    stepLabel: 'Recorded',
    title: 'Step 04 — Ballot Deposited',
    description:
      'Your sealed ballot has been deposited into the box. Every valid vote carries equal constitutional weight.',
    icon: PartyPopper,
    action: 'Run Simulation Again',
  },
];

export function SimulatorFlow() {
  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);
  const { addXp } = useUser();

  const handleNext = async () => {
    if (step < SIMULATOR_STEPS.length - 1) {
      if (step === SIMULATOR_STEPS.length - 2) {
        await addXp(100);
        confetti({
          particleCount: 110,
          spread: 65,
          origin: { y: 0.6 },
          colors: ['#1D3557', '#C84B31', '#2D6A4F', '#D97706'],
        });
      }
      setStep(step + 1);
    } else {
      setStep(0);
      setSelection(null);
    }
  };

  const current = SIMULATOR_STEPS[step];
  const Icon = current.icon;

  return (
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-10 md:py-14 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Left Stage Plate & Step Ledger (5 Cols) */}
        <aside className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-xs text-[#C84B31]">
              Interactive Simulation · +100 XP
            </p>
            <h1 className="font-serif text-4xl font-semibold text-[#18181B] tracking-tight">
              Polling Booth Studio
            </h1>
            <figure>
              <div className="bg-[#EDE8DE] border border-[#DDD6C9] p-2.5">
                {!imgError ? (
                  <img
                    src="/src/assets/images/art_simulator_booth_1795366355327.jpg"
                    alt="Sunlit polling booth interior with wooden ballot box and folded paper ballot"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full aspect-video object-cover"
                  />
                ) : (
                  <div className="w-full aspect-video flex items-center justify-center bg-[#EDE8DE]">
                    <Vote size={36} className="text-[#1D3557]" />
                  </div>
                )}
              </div>
              <figcaption className="mt-2 text-xs font-serif italic text-[#57534E]">
                Plate III — The Quiet Polling Booth, Gouache & Ink
              </figcaption>
            </figure>
          </div>

          {/* Step Rail */}
          <div className="border-t border-[#DDD6C9] pt-6 space-y-2.5">
            {SIMULATOR_STEPS.map((s, idx) => {
              const isDone = idx < step;
              const isActive = idx === step;
              return (
                <div
                  key={s.id}
                  className={`flex items-center justify-between py-2 px-3 border transition-colors ${
                    isActive
                      ? 'bg-white border-[#C84B31] text-[#18181B]'
                      : isDone
                        ? 'bg-[#EDE8DE]/60 border-[#DDD6C9] text-[#2D6A4F]'
                        : 'border-transparent text-[#57534E]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tabular-nums">0{idx + 1}</span>
                    <span className="text-sm font-medium">{s.stepLabel}</span>
                  </div>
                  <span className="font-mono text-[11px]">
                    {isDone ? 'Verified' : isActive ? 'Active' : 'Pending'}
                  </span>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right Interactive Booth Console (7 Cols) */}
        <section className="lg:col-span-7 flex flex-col justify-between bg-white border border-[#DDD6C9] p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col justify-between space-y-8"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#DDD6C9] pb-4">
                  <div className="w-12 h-12 border border-[#1D3557]/25 bg-[#F7F4EE] text-[#1D3557] flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <span className="font-mono text-xs text-[#57534E] tabular-nums">
                    Stage 0{step + 1} / 0{SIMULATOR_STEPS.length}
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#18181B]">
                    {current.title}
                  </h2>
                  <p className="text-base text-[#57534E] leading-relaxed max-w-xl">
                    {current.description}
                  </p>
                </div>

                {current.candidates && (
                  <div className="space-y-3 pt-2">
                    <p className="font-mono text-xs text-[#57534E]">
                      Official Mock Ballot — Select One Option
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {current.candidates.map((c, idx) => {
                        const isSelected = selection === c;
                        return (
                          <button
                            id={`candidate-${c.toLowerCase()}`}
                            key={c}
                            type="button"
                            onClick={() => setSelection(c)}
                            className={`p-4 border text-left transition-colors flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'border-[#C84B31] bg-[#C84B31]/5 text-[#18181B]'
                                : 'border-[#DDD6C9] bg-[#F7F4EE]/50 text-[#18181B] hover:border-[#1D3557]'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-xs text-[#57534E] tabular-nums">
                                0{idx + 1}
                              </span>
                              <span className="font-semibold text-sm">{c}</span>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                isSelected ? 'border-[#C84B31] bg-[#C84B31]' : 'border-[#57534E]/40'
                              }`}
                            >
                              {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === SIMULATOR_STEPS.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 bg-[#EDE8DE] border border-[#2D6A4F]/40 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 text-[#2D6A4F]">
                      <CheckCircle2 size={20} />
                      <div>
                        <p className="font-semibold text-sm text-[#18181B]">
                          Civic Participation Verified
                        </p>
                        <p className="text-xs text-[#57534E]">
                          Selection recorded privately ({selection || 'Confidential'})
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-lg font-semibold text-[#2D6A4F] tabular-nums">
                      +100 XP
                    </span>
                  </motion.div>
                )}
              </div>

              <div className="pt-6 border-t border-[#DDD6C9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#57534E] italic font-serif max-w-sm">
                  Secret ballots protect every citizen from coercion and preserve fair democratic outcomes.
                </p>

                <button
                  id={`simulator-next-${step}`}
                  type="button"
                  onClick={handleNext}
                  disabled={current.id === 'choice' && !selection}
                  className="px-6 py-3.5 bg-[#C84B31] text-[#F7F4EE] text-sm font-semibold rounded-sm inline-flex items-center justify-center gap-2.5 hover:bg-[#A93C25] transition-colors disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  {step === SIMULATOR_STEPS.length - 1 ? <RotateCcw size={15} /> : null}
                  <span>{current.action}</span>
                  {step < SIMULATOR_STEPS.length - 1 ? <ArrowRight size={15} /> : null}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
