import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, CheckCircle2, Lock, ArrowRight, X, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LEVELS } from '../../constants/content';
import { useUser } from '../../context/UserContext';
import { Module, Question } from '../../types';

const STAGE_SUMMARIES: Record<number, string> = {
  1: 'Foundations of popular sovereignty and why a single vote carries institutional weight.',
  2: 'Comparing national general elections against local municipal governance.',
  3: 'Voter eligibility, registration rolls, and fraud-prevention protocols.',
  4: 'How party manifestos, campaigns, and pre-poll silence periods shape voter choice.',
  5: 'Spotting misinformation and upholding the integrity of the secret ballot.',
  6: 'Proportional representation, first-past-the-post, and compulsory systems worldwide.',
};

export function LearnSection() {
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { profile, completeModule, addXp } = useUser();

  const totalModules = LEVELS.reduce((acc, l) => acc + l.modules.length, 0);
  const completedCount = profile?.completedModules.length ?? 0;
  const progress = Math.round((completedCount / totalModules) * 100);

  const handleCompleteModule = async (module: Module) => {
    if (module.quiz && module.quiz.length > 0) {
      setShowQuiz(true);
    } else {
      await completeModule(module.id);
      await addXp(module.xp);
      setSelectedModule(null);
    }
  };

  const isModuleLocked = (levelId: number) => {
    if (!profile) return true;
    return levelId > (profile.currentLevel || 1);
  };

  const isModuleCompleted = (moduleId: string) => {
    return Boolean(profile?.completedModules.includes(moduleId));
  };

  return (
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-10 md:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Sticky Editorial Index (4 Cols) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-xs text-[#57534E]">
              Curriculum · {LEVELS.length} Stages
            </p>
            <h1 className="font-serif text-4xl font-semibold text-[#18181B] tracking-tight">
              Your Civic Journey
            </h1>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Progress through each monograph in sequence. Complete the brief knowledge check at
              the end of each stage to unlock the next chapter.
            </p>
          </div>

          <div className="bg-white border border-[#DDD6C9] p-6 space-y-5">
            <div className="flex items-center justify-between text-xs font-mono text-[#57534E] tabular-nums">
              <span>Total Progress</span>
              <span className="text-[#1D3557] font-semibold">{progress}%</span>
            </div>
            <div className="h-1.5 bg-[#EDE8DE] overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-[#1D3557]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#DDD6C9] font-mono tabular-nums">
              <div>
                <p className="text-[11px] text-[#57534E]">Experience</p>
                <p className="text-lg font-semibold text-[#18181B]">
                  {(profile?.xp ?? 0).toLocaleString()} XP
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#57534E]">Honors Earned</p>
                <p className="text-lg font-semibold text-[#18181B]">
                  {profile?.badges.length ?? 0}
                </p>
              </div>
            </div>
          </div>

          <figure className="hidden lg:block">
            <div className="bg-[#EDE8DE] border border-[#DDD6C9] p-2.5">
              {!imgError ? (
                <img
                  src="/src/assets/images/art_curriculum_emblem_1795366356642.jpg"
                  alt="Bauhaus geometric illustration of ascending civic steps and brass scales"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full aspect-[4/3] object-cover"
                />
              ) : (
                <div className="w-full aspect-[4/3] flex items-center justify-center bg-[#EDE8DE]">
                  <BookOpen size={32} className="text-[#1D3557]" />
                </div>
              )}
            </div>
            <figcaption className="mt-2 text-xs font-serif italic text-[#57534E]">
              Fig. 02 — Ascending Civic Literacy
            </figcaption>
          </figure>
        </aside>

        {/* Right Staggered Asymmetric Chapter Path (8 Cols) */}
        <section className="lg:col-span-8 relative space-y-6">
          {LEVELS.map((level, idx) => {
            const locked = isModuleLocked(level.id);
            const current = (profile?.currentLevel || 1) === level.id;
            const completed = (profile?.currentLevel || 1) > level.id;
            const offsetRight = idx % 2 === 1;

            return (
              <div
                key={level.id}
                className={`transition-transform duration-200 ${
                  offsetRight ? 'md:ml-12' : 'md:mr-12'
                }`}
              >
                <div
                  className={`border p-6 md:p-8 transition-colors duration-150 ${
                    locked
                      ? 'bg-[#EDE8DE]/60 border-[#DDD6C9] opacity-75'
                      : current
                        ? 'bg-white border-[#C84B31]'
                        : 'bg-white border-[#DDD6C9] hover:border-[#1D3557]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#DDD6C9]">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="text-[#57534E] tabular-nums">Stage 0{level.id}</span>
                        <span aria-hidden="true">·</span>
                        {completed && (
                          <span className="inline-flex items-center gap-1 text-[#2D6A4F] font-medium">
                            <CheckCircle2 size={13} />
                            <span>Completed</span>
                          </span>
                        )}
                        {current && (
                          <span className="text-[#C84B31] font-semibold">
                            Active Stage
                          </span>
                        )}
                        {locked && (
                          <span className="inline-flex items-center gap-1 text-[#57534E]">
                            <Lock size={12} />
                            <span>Locked</span>
                          </span>
                        )}
                      </div>
                      <h2 className="font-serif text-2xl font-semibold text-[#18181B]">
                        {level.title}
                      </h2>
                    </div>

                    <span className="font-mono text-xs text-[#57534E] tabular-nums whitespace-nowrap shrink-0">
                      {level.modules.length} {level.modules.length === 1 ? 'Module' : 'Modules'}
                    </span>
                  </div>

                  <p className="text-sm text-[#57534E] leading-relaxed py-4">
                    {STAGE_SUMMARIES[level.id]}
                  </p>

                  {/* Module Rows */}
                  <div className="space-y-2 pt-2">
                    {level.modules.map((mod) => {
                      const modDone = isModuleCompleted(mod.id);
                      return (
                        <button
                          key={mod.id}
                          id={`level-node-${level.id}`}
                          type="button"
                          disabled={locked}
                          onClick={() => {
                            setShowQuiz(false);
                            setSelectedModule(mod);
                          }}
                          className={`w-full text-left px-4 py-3.5 border flex items-center justify-between gap-4 transition-colors duration-150 ${
                            locked
                              ? 'border-[#DDD6C9] bg-[#F7F4EE]/60 text-[#57534E] cursor-not-allowed'
                              : 'border-[#DDD6C9] bg-[#F7F4EE]/50 hover:bg-[#EDE8DE] hover:border-[#1D3557]/40 text-[#18181B]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-sm truncate">{mod.title}</p>
                            <p className="text-xs text-[#57534E] truncate">{mod.description}</p>
                          </div>

                          <div className="flex items-center gap-4 shrink-0 font-mono text-xs tabular-nums">
                            <span className="text-[#57534E]">+{mod.xp} XP</span>
                            {modDone ? (
                              <span className="inline-flex items-center gap-1 text-[#2D6A4F]">
                                <CheckCircle2 size={14} />
                                <span>Review</span>
                              </span>
                            ) : locked ? (
                              <Lock size={14} className="text-[#57534E]" />
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[#1D3557] font-semibold">
                                <span>Open</span>
                                <ArrowRight size={14} />
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>

      {/* Editorial Folio Lesson & Quiz Modal */}
      <AnimatePresence>
        {selectedModule && (
          <motion.div
            id="module-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#18181B]/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
          >
            <motion.div
              id="module-modal-content"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#F7F4EE] border border-[#18181B]/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="p-8 md:p-10 space-y-8">
                {!showQuiz ? (
                  <>
                    <div className="flex justify-between items-start gap-6 border-b border-[#DDD6C9] pb-5">
                      <div className="space-y-1.5">
                        <p className="font-mono text-xs text-[#C84B31]">
                          Reading Folio · +{selectedModule.xp} XP
                        </p>
                        <h3 className="font-serif text-3xl font-semibold text-[#18181B] leading-tight">
                          {selectedModule.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedModule(null)}
                        aria-label="Close lesson"
                        className="p-2 border border-[#DDD6C9] bg-white hover:bg-[#EDE8DE] transition-colors shrink-0"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <p className="font-serif italic text-base text-[#57534E] leading-relaxed">
                      {selectedModule.description}
                    </p>

                    <div className="bg-white border border-[#DDD6C9] p-6 md:p-8">
                      <p className="text-[#18181B] leading-relaxed text-base md:text-lg first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#1D3557]">
                        {selectedModule.content}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedModule(null)}
                        className="px-5 py-3 border border-[#DDD6C9] bg-white text-xs font-semibold text-[#57534E] hover:text-[#18181B] transition-colors"
                      >
                        Close
                      </button>
                      <button
                        id={`start-quiz-${selectedModule.id}`}
                        type="button"
                        onClick={() => handleCompleteModule(selectedModule)}
                        className="px-6 py-3 bg-[#1D3557] text-[#F7F4EE] text-sm font-semibold rounded-sm inline-flex items-center gap-2 hover:bg-[#162944] transition-colors"
                      >
                        <span>
                          {isModuleCompleted(selectedModule.id) ? 'Review Knowledge Check' : 'Start Knowledge Check'}
                        </span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </>
                ) : (
                  <QuizView
                    questions={selectedModule.quiz}
                    moduleXp={selectedModule.xp}
                    onComplete={async (score) => {
                      await completeModule(selectedModule.id);
                      await addXp(selectedModule.xp + score * 10);
                    }}
                    onClose={() => {
                      setSelectedModule(null);
                      setShowQuiz(false);
                    }}
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QuizView({
  questions,
  moduleXp,
  onComplete,
  onClose,
}: {
  questions: Question[];
  moduleXp: number;
  onComplete: (score: number) => void;
  onClose: () => void;
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = () => {
    if (selectedOpt === null) return;
    if (selectedOpt === questions[currentIdx].correctAnswer) {
      setScore((s) => s + 1);
    }
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOpt(null);
      setShowExplanation(false);
    } else {
      setFinished(true);
      onComplete(score);
      confetti({
        particleCount: 110,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#1D3557', '#C84B31', '#2D6A4F', '#D97706'],
      });
    }
  };

  if (finished) {
    return (
      <div className="py-6 space-y-8 text-center">
        <div className="w-16 h-16 mx-auto border border-[#2D6A4F] bg-[#2D6A4F]/10 text-[#2D6A4F] flex items-center justify-center rounded-full">
          <Award size={28} />
        </div>

        <div className="space-y-2">
          <p className="font-mono text-xs text-[#2D6A4F]">Stage Verified</p>
          <h4 className="font-serif text-3xl font-semibold text-[#18181B]">
            Module Completed
          </h4>
          <p className="text-sm text-[#57534E]">
            You answered {score} of {questions.length} questions accurately.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto font-mono tabular-nums">
          <div className="bg-white border border-[#DDD6C9] p-4">
            <span className="text-[11px] text-[#57534E] block">Accuracy Bonus</span>
            <span className="text-2xl font-semibold text-[#C84B31]">+{10 * score} XP</span>
          </div>
          <div className="bg-white border border-[#DDD6C9] p-4">
            <span className="text-[11px] text-[#57534E] block">Stage Reward</span>
            <span className="text-2xl font-semibold text-[#1D3557]">+{moduleXp} XP</span>
          </div>
        </div>

        <button
          id="quiz-finish"
          type="button"
          onClick={onClose}
          className="px-7 py-3 bg-[#1D3557] text-[#F7F4EE] text-sm font-semibold rounded-sm hover:bg-[#162944] transition-colors"
        >
          Return to Curriculum
        </button>
      </div>
    );
  }

  const current = questions[currentIdx];

  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between border-b border-[#DDD6C9] pb-4">
        <span className="font-mono text-xs text-[#57534E] tabular-nums">
          Question 0{currentIdx + 1} / 0{questions.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quiz"
          className="p-1.5 border border-[#DDD6C9] bg-white hover:bg-[#EDE8DE] transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      <div className="w-full h-1 bg-[#EDE8DE] overflow-hidden">
        <div
          className="h-full bg-[#C84B31] transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        />
      </div>

      <h4 className="font-serif text-2xl font-semibold text-[#18181B] leading-snug">
        {current.text}
      </h4>

      <div className="space-y-2.5">
        {current.options.map((opt, i) => {
          let style = 'border-[#DDD6C9] bg-white text-[#18181B] hover:border-[#1D3557]';
          let badgeText = '';
          if (showExplanation) {
            if (i === current.correctAnswer) {
              style = 'border-[#2D6A4F] bg-[#2D6A4F]/10 text-[#18181B]';
              badgeText = 'Correct';
            } else if (i === selectedOpt) {
              style = 'border-[#C84B31] bg-[#C84B31]/10 text-[#C84B31]';
              badgeText = 'Selected';
            } else {
              style = 'border-[#DDD6C9] bg-[#EDE8DE]/50 text-[#57534E] opacity-60';
            }
          } else if (selectedOpt === i) {
            style = 'border-[#1D3557] bg-[#1D3557]/5 text-[#18181B]';
          }

          return (
            <button
              key={i}
              type="button"
              disabled={showExplanation}
              onClick={() => !showExplanation && setSelectedOpt(i)}
              className={`w-full text-left p-4 border font-medium text-sm transition-colors flex items-center justify-between gap-4 ${style}`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`w-7 h-7 font-mono text-xs flex items-center justify-center shrink-0 border ${
                    selectedOpt === i
                      ? 'bg-[#1D3557] text-[#F7F4EE] border-[#1D3557]'
                      : 'bg-[#F7F4EE] text-[#57534E] border-[#DDD6C9]'
                  }`}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{opt}</span>
              </div>
              {badgeText && (
                <span className="font-mono text-[11px] shrink-0">{badgeText}</span>
              )}
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-[#EDE8DE] border border-[#DDD6C9] text-sm text-[#18181B] leading-relaxed"
        >
          {current.explanation}
        </motion.div>
      )}

      <div className="flex justify-end">
        <button
          id="quiz-action"
          type="button"
          onClick={showExplanation ? handleNext : handleAnswer}
          disabled={selectedOpt === null}
          className="px-6 py-3 bg-[#1D3557] text-[#F7F4EE] text-sm font-semibold rounded-sm hover:bg-[#162944] transition-colors disabled:opacity-40"
        >
          {showExplanation ? 'Continue' : 'Check Answer'}
        </button>
      </div>
    </div>
  );
}
