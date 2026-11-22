import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Vote, Clock, Trophy } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { BADGES, LEVELS, getBadgeIcon } from '../../constants/content';

export function HomeSection({ setSection }: { setSection: (s: string) => void }) {
  const { profile } = useUser();
  const [curriculumImgError, setCurriculumImgError] = useState(false);
  const [simImgError, setSimImgError] = useState(false);
  const [timelineImgError, setTimelineImgError] = useState(false);

  if (!profile) return null;

  const totalModules = LEVELS.reduce((acc, l) => acc + l.modules.length, 0);
  const completedCount = profile.completedModules.length;
  const progress = Math.round((completedCount / totalModules) * 100);
  const currentStage =
    profile.currentLevel > LEVELS.length
      ? 'All Stages Mastered'
      : `Stage 0${profile.currentLevel} — ${LEVELS.find((l) => l.id === profile.currentLevel)?.title ?? ''}`;

  return (
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-10 md:py-14 space-y-14">
      {/* Asymmetric 7/5 Hero Exhibition Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#DDD6C9] p-8 md:p-10 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#57534E]">
              <span>Active Monograph</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{completedCount}/{totalModules} Modules</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{profile.streak || 1} Day Streak</span>
            </div>

            <h1 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-[#18181B] leading-[1.1]">
              {currentStage}
            </h1>

            <p className="text-base text-[#57534E] leading-relaxed max-w-xl">
              {profile.currentLevel > LEVELS.length
                ? 'You have completed every civic stage in the archive. Revisit any lesson to sharpen your understanding or step back into the simulator.'
                : 'Continue through your guided civic curriculum. Complete modules and knowledge checks to unlock exhibition honors.'}
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-[#DDD6C9]">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-[#57534E] tabular-nums">
                <span>Curriculum Completion</span>
                <span className="text-[#1D3557] font-semibold">{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#EDE8DE] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-[#1D3557]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                id="continue-learning"
                type="button"
                onClick={() => setSection('learn')}
                className="px-6 py-3 bg-[#1D3557] text-[#F7F4EE] text-sm font-semibold rounded-sm inline-flex items-center gap-3 hover:bg-[#162944] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <BookOpen size={16} />
                <span>{profile.currentLevel > LEVELS.length ? 'Revisit Archive' : 'Resume Curriculum'}</span>
                <ArrowRight size={15} />
              </button>

              <div className="flex items-center gap-6 font-mono text-xs text-[#57534E] tabular-nums">
                <div>
                  <span className="block text-[11px] text-[#57534E]">Experience</span>
                  <span className="text-base font-semibold text-[#18181B]">
                    {profile.xp.toLocaleString()} XP
                  </span>
                </div>
                <div className="h-7 w-px bg-[#DDD6C9]" />
                <div>
                  <span className="block text-[11px] text-[#57534E]">Honors</span>
                  <span className="text-base font-semibold text-[#18181B]">
                    {profile.badges.length}/{BADGES.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Framed Study Plate */}
        <figure className="lg:col-span-5 flex flex-col">
          <div className="flex-1 bg-[#EDE8DE] border border-[#DDD6C9] p-3 flex flex-col">
            {!curriculumImgError ? (
              <img
                src="/src/assets/images/art_curriculum_emblem_1795366356642.jpg"
                alt="Minimalist Bauhaus architectural illustration of ascending steps, geometric ballots, and brass scales"
                referrerPolicy="no-referrer"
                onError={() => setCurriculumImgError(true)}
                className="w-full h-full min-h-[260px] object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[260px] bg-gradient-to-br from-[#1D3557]/10 to-[#C84B31]/10 flex flex-col items-center justify-center p-6">
                <BookOpen size={36} className="text-[#1D3557]" />
              </div>
            )}
          </div>
          <figcaption className="mt-2 text-xs font-serif italic text-[#57534E] flex justify-between">
            <span>Plate II — Civic Balance & Progression</span>
            <span className="font-mono not-italic tabular-nums">6 Stages</span>
          </figcaption>
        </figure>
      </section>

      {/* Asymmetric 5/7 Interactive Wings */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left 5 cols: Simulator */}
        <article
          id="goto-simulator"
          onClick={() => setSection('simulator')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setSection('simulator')}
          className="lg:col-span-5 bg-white border border-[#DDD6C9] hover:border-[#C84B31] transition-colors duration-150 cursor-pointer flex flex-col justify-between group"
        >
          <div className="p-3 pb-0">
            <div className="aspect-video bg-[#EDE8DE] overflow-hidden">
              {!simImgError ? (
                <img
                  src="/src/assets/images/art_simulator_booth_1795366355327.jpg"
                  alt="Editorial gouache illustration of a sunlit wooden polling booth and ballot paper"
                  referrerPolicy="no-referrer"
                  onError={() => setSimImgError(true)}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#EDE8DE]">
                  <Vote size={32} className="text-[#C84B31]" />
                </div>
              )}
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-[#57534E]">
              <span>Interactive Sandbox</span>
              <span className="text-[#C84B31] tabular-nums">+100 XP</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#18181B]">
              Polling Booth Simulator
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Walk step-by-step through voter ID verification, indelible ink marking, and casting
              a confidential mock ballot.
            </p>
            <div className="pt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#C84B31] group-hover:gap-3 transition-all">
              <span>Enter Polling Booth</span>
              <ArrowRight size={14} />
            </div>
          </div>
        </article>

        {/* Right 7 cols: Timeline Chronicle */}
        <article
          id="goto-timeline"
          onClick={() => setSection('timeline')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setSection('timeline')}
          className="lg:col-span-7 bg-white border border-[#DDD6C9] hover:border-[#1D3557] transition-colors duration-150 cursor-pointer flex flex-col justify-between group lg:mt-6"
        >
          <div className="p-3 pb-0">
            <div className="aspect-video bg-[#EDE8DE] overflow-hidden">
              {!timelineImgError ? (
                <img
                  src="/src/assets/images/art_timeline_archive_1795366355742.jpg"
                  alt="Linocut panorama illustrating the democratic election journey from assembly to results"
                  referrerPolicy="no-referrer"
                  onError={() => setTimelineImgError(true)}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#EDE8DE]">
                  <Clock size={32} className="text-[#1D3557]" />
                </div>
              )}
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-[#57534E]">
              <span>Exhibition Chronicle</span>
              <span className="tabular-nums">6 Phases</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#18181B]">
              The Election Roadmap
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed max-w-xl">
              Inspect every constitutional milestone from the initial gazette announcement and
              nomination affidavits to silence periods, vote tallying, and official certification.
            </p>
            <div className="pt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#1D3557] group-hover:gap-3 transition-all">
              <span>Explore Chronicle</span>
              <ArrowRight size={14} />
            </div>
          </div>
        </article>
      </section>

      {/* Curatorial Honors Cabinet */}
      <section className="bg-[#EDE8DE] border border-[#DDD6C9] p-8 md:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DDD6C9] pb-5">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#57534E]">Citizen Archive</p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#18181B] flex items-center gap-3">
              <Trophy size={22} className="text-[#C84B31]" />
              <span>Exhibition Honors</span>
            </h2>
          </div>
          <button
            id="view-badges-full"
            type="button"
            onClick={() => setSection('profile')}
            className="text-xs font-semibold text-[#1D3557] hover:text-[#C84B31] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Full Collection ({profile.badges.length}/{BADGES.length})</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {BADGES.map((badge) => {
            const isOwned = profile.badges.some((b) => b.id === badge.id);
            const Icon = getBadgeIcon(badge.icon);

            return (
              <div
                key={badge.id}
                className={`p-4 border transition-colors flex flex-col items-center text-center gap-3 ${
                  isOwned
                    ? 'bg-white border-[#1D3557]/30 text-[#18181B]'
                    : 'bg-[#F7F4EE]/60 border-[#DDD6C9] text-[#57534E]'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center border ${
                    isOwned
                      ? 'bg-[#1D3557] text-[#F7F4EE] border-[#1D3557]'
                      : 'bg-[#EDE8DE] text-[#57534E]/60 border-[#DDD6C9]'
                  }`}
                >
                  <Icon size={20} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold leading-snug">
                    {badge.title}
                  </p>
                  <p className="font-mono text-[10px] text-[#57534E]">
                    {isOwned ? 'Earned' : 'Locked'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
