import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Milestone, Lightbulb, ListTodo } from 'lucide-react';
import { TIMELINE } from '../../constants/content';

const PHASE_TASKS: Record<string, string[]> = {
  announcement: ['Official Gazetting', 'Model Code Activation', 'Budget Approval'],
  nominations: ['Form Filling', 'Security Deposit', 'Affidavit Submission', 'Symbol Allocation'],
  campaign: ['Public Rallies', 'Media Interviews', 'Manifesto Launch', 'Door-to-door Visits'],
  voting: ['Booth Setup', 'Voter Verification', 'Button Pressing', 'Ink Marking'],
  counting: ['Seal Verification', 'Round-wise Tallying', 'Candidate Observation'],
  results: ['Certificate Issuance', 'Winner Notification', 'Transition Preparation'],
};

const PHASE_FUN_FACTS: Record<string, string> = {
  announcement: 'In several democracies, election dates are scheduled on Sundays or public holidays to maximize citizen turnout.',
  nominations: 'Candidates frequently file multiple nomination paper sets so clerical errors cannot disqualify their candidacy.',
  campaign: 'The pre-election silence period halts campaigning 24 to 48 hours before polls open, giving voters quiet time to reflect.',
  voting: 'India’s general elections require more than one million staffed polling stations spanning islands, deserts, and mountain passes.',
  counting: 'Voter Verified Paper Audit Trails (VVPAT) let citizens confirm that their electronic ballot recorded the exact intended choice.',
  results: 'Smaller municipal districts sometimes certify and publish full results within minutes of polls closing.',
};

export function TimelineExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);
  const [imgError, setImgError] = useState(false);

  const handlePhaseVisit = (idx: number) => {
    setSelectedIndex(idx);
    setVisitedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const progress = useMemo(() => {
    return Math.round((visitedIndices.length / TIMELINE.length) * 100);
  }, [visitedIndices.length]);

  const activePhase = TIMELINE[selectedIndex];

  return (
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-10 md:py-14 space-y-12">
      {/* Asymmetric 7/5 Panoramic Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border-b border-[#DDD6C9] pb-12">
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-xs text-[#57534E]">
              Exhibition Chronicle · {TIMELINE.length} Phases
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[#18181B] tracking-tight">
              The Election Roadmap
            </h1>
            <p className="text-base text-[#57534E] leading-relaxed">
              Trace the constitutional lifecycle of an election from the first official gazette to
              final result certification.
            </p>
          </div>

          <div className="bg-white border border-[#DDD6C9] p-5 space-y-3">
            <div className="flex items-center justify-between font-mono text-xs tabular-nums">
              <span className="text-[#57534E]">Phases Explored</span>
              <span className="text-[#1D3557] font-semibold">
                {visitedIndices.length}/{TIMELINE.length} ({progress}%)
              </span>
            </div>
            <div className="h-1.5 bg-[#EDE8DE] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-[#1D3557]"
              />
            </div>
          </div>
        </div>

        <figure className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-[#EDE8DE] border border-[#DDD6C9] p-2.5">
            {!imgError ? (
              <img
                src="/src/assets/images/art_timeline_archive_1795366355742.jpg"
                alt="Editorial linocut panorama depicting civic assembly, voting booth, and official result certification"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full min-h-[240px] object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[240px] flex items-center justify-center bg-[#EDE8DE]">
                <Milestone size={36} className="text-[#1D3557]" />
              </div>
            )}
          </div>
          <figcaption className="mt-2 text-xs font-serif italic text-[#57534E] flex justify-between">
            <span>Plate IV — Chronicle of the Ballot, Linocut Triptych</span>
            <span className="font-mono not-italic">Archive Series</span>
          </figcaption>
        </figure>
      </section>

      {/* Interactive Chapter Selector Rail + Asymmetric Broadsheet Detail */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Phase Index Rail (4 Cols) */}
        <div className="lg:col-span-4 space-y-2">
          {TIMELINE.map((phase, idx) => {
            const isSelected = idx === selectedIndex;
            const isVisited = visitedIndices.includes(idx);

            return (
              <button
                key={phase.id}
                id={`timeline-node-${phase.id}`}
                type="button"
                onClick={() => handlePhaseVisit(idx)}
                className={`w-full text-left p-4 border transition-colors flex items-center justify-between gap-4 ${
                  isSelected
                    ? 'bg-white border-[#C84B31] text-[#18181B]'
                    : 'bg-[#F7F4EE] border-[#DDD6C9] hover:bg-white text-[#57534E] hover:text-[#18181B]'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-[#C84B31] font-semibold' : 'text-[#57534E]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-base font-semibold truncate">{phase.title}</p>
                    <p className="text-xs text-[#57534E] truncate">{phase.description}</p>
                  </div>
                </div>
                {isVisited && (
                  <CheckCircle2
                    size={15}
                    className={`shrink-0 ${isSelected ? 'text-[#C84B31]' : 'text-[#2D6A4F]'}`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Broadsheet Exhibition Folio (8 Cols) */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={activePhase.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-[#DDD6C9] p-8 md:p-10 space-y-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD6C9] pb-5">
                <div className="space-y-1">
                  <p className="font-mono text-xs text-[#C84B31] tabular-nums">
                    Phase 0{selectedIndex + 1} of 0{TIMELINE.length}
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#18181B]">
                    {activePhase.title}
                  </h2>
                </div>
                <Milestone size={24} className="text-[#1D3557]" />
              </div>

              <p className="font-serif text-xl italic text-[#18181B] leading-relaxed">
                “{activePhase.description}”
              </p>

              <p className="text-base text-[#57534E] leading-relaxed">
                {activePhase.details}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#DDD6C9]">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#1D3557]">
                    <ListTodo size={14} />
                    <span>Operational Milestones</span>
                  </div>
                  <ul className="space-y-2">
                    {PHASE_TASKS[activePhase.id]?.map((task, i) => (
                      <li
                        key={task}
                        className="flex items-center gap-3 py-2 border-b border-[#EDE8DE] text-sm text-[#18181B]"
                      >
                        <span className="font-mono text-xs text-[#57534E] tabular-nums">
                          0{i + 1}
                        </span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#EDE8DE] border border-[#DDD6C9] p-6 flex flex-col justify-between space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#C84B31]">
                    <Lightbulb size={15} />
                    <span>Archival Margin Note</span>
                  </div>
                  <p className="text-sm text-[#18181B] leading-relaxed">
                    {PHASE_FUN_FACTS[activePhase.id]}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#DDD6C9]">
                <button
                  type="button"
                  disabled={selectedIndex === 0}
                  onClick={() => handlePhaseVisit(selectedIndex - 1)}
                  className="px-4 py-2 border border-[#DDD6C9] text-xs font-semibold text-[#18181B] hover:bg-[#EDE8DE] transition-colors disabled:opacity-40"
                >
                  Previous Phase
                </button>
                <button
                  type="button"
                  disabled={selectedIndex === TIMELINE.length - 1}
                  onClick={() => handlePhaseVisit(selectedIndex + 1)}
                  className="px-5 py-2 bg-[#1D3557] text-[#F7F4EE] text-xs font-semibold hover:bg-[#162944] transition-colors disabled:opacity-40"
                >
                  Next Phase
                </button>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
