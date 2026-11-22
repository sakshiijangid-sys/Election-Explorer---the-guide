import React, { useState } from 'react';
import { LogOut, Medal, Mail, Bell, Check } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { BADGES, getBadgeIcon } from '../../constants/content';

export function ProfileSection() {
  const { profile, user, logout } = useUser();
  const [avatarError, setAvatarError] = useState(false);
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [emailCopied, setEmailCopied] = useState(false);

  if (!profile || !user) return null;

  const initial = (user.displayName || user.email || 'C').charAt(0).toUpperCase();

  const handleCopyEmail = () => {
    if (user.email && navigator.clipboard) {
      navigator.clipboard.writeText(user.email).catch(() => undefined);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-10 md:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Citizen Dossier (5 Cols) */}
        <aside className="lg:col-span-5 bg-white border border-[#DDD6C9] p-8 space-y-8">
          <div className="flex items-center gap-5 border-b border-[#DDD6C9] pb-6">
            <div className="w-20 h-20 rounded-full border border-[#DDD6C9] bg-[#1D3557] text-[#F7F4EE] overflow-hidden flex items-center justify-center shrink-0">
              {user.photoURL && !avatarError ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Citizen portrait'}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-serif text-2xl font-semibold">{initial}</span>
              )}
            </div>

            <div className="min-w-0 space-y-1">
              <p className="font-mono text-xs text-[#C84B31]">Citizen Dossier</p>
              <h1 className="font-serif text-2xl font-semibold text-[#18181B] truncate">
                {user.displayName || 'Citizen Explorer'}
              </h1>
              <p className="text-xs text-[#57534E] truncate">{user.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 font-mono tabular-nums border-b border-[#DDD6C9] pb-6">
            <div>
              <span className="block text-[11px] text-[#57534E]">Streak</span>
              <span className="text-xl font-semibold text-[#18181B]">{profile.streak}d</span>
            </div>
            <div>
              <span className="block text-[11px] text-[#57534E]">Experience</span>
              <span className="text-xl font-semibold text-[#1D3557]">
                {profile.xp.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#57534E]">Stage</span>
              <span className="text-xl font-semibold text-[#18181B]">
                0{Math.min(profile.currentLevel, 6)}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs text-[#57534E]">Account Preferences</p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full flex items-center justify-between p-3.5 border border-[#DDD6C9] bg-[#F7F4EE]/50 hover:bg-[#EDE8DE] transition-colors text-sm"
            >
              <span className="flex items-center gap-3 text-[#18181B] min-w-0">
                <Mail size={16} className="text-[#57534E] shrink-0" />
                <span className="truncate">{user.email || 'Account Email'}</span>
              </span>
              <span className="font-mono text-xs text-[#1D3557] shrink-0">
                {emailCopied ? 'Copied' : 'Copy'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setRemindersEnabled((v) => !v)}
              className="w-full flex items-center justify-between p-3.5 border border-[#DDD6C9] bg-[#F7F4EE]/50 hover:bg-[#EDE8DE] transition-colors text-sm"
            >
              <span className="flex items-center gap-3 text-[#18181B]">
                <Bell size={16} className="text-[#57534E] shrink-0" />
                <span>Daily Study Reminders</span>
              </span>
              <span className="font-mono text-xs text-[#2D6A4F] inline-flex items-center gap-1">
                {remindersEnabled && <Check size={13} />}
                <span>{remindersEnabled ? 'Enabled' : 'Paused'}</span>
              </span>
            </button>
          </div>

          <button
            id="profile-logout"
            type="button"
            onClick={logout}
            className="w-full py-3 border border-[#C84B31] text-[#C84B31] hover:bg-[#C84B31] hover:text-[#F7F4EE] transition-colors text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </aside>

        {/* Right Exhibition Medal Cabinet (7 Cols) */}
        <section className="lg:col-span-7 bg-white border border-[#DDD6C9] p-8 md:p-10 space-y-8">
          <div className="flex items-end justify-between border-b border-[#DDD6C9] pb-5">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#57534E]">Commemorative Honors</p>
              <h2 className="font-serif text-3xl font-semibold text-[#18181B] flex items-center gap-3">
                <Medal size={22} className="text-[#C84B31]" />
                <span>Medal Cabinet</span>
              </h2>
            </div>
            <span className="font-mono text-sm text-[#1D3557] font-semibold tabular-nums">
              {profile.badges.length} / {BADGES.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BADGES.map((badge) => {
              const Icon = getBadgeIcon(badge.icon);
              const isOwned = profile.badges.some((b) => b.id === badge.id);

              return (
                <div
                  key={badge.id}
                  className={`p-5 border flex items-start gap-4 transition-colors ${
                    isOwned
                      ? 'bg-[#F7F4EE]/60 border-[#1D3557]/30 text-[#18181B]'
                      : 'bg-[#EDE8DE]/40 border-[#DDD6C9] text-[#57534E]'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border ${
                      isOwned
                        ? 'bg-[#1D3557] text-[#F7F4EE] border-[#1D3557]'
                        : 'bg-white text-[#57534E]/50 border-[#DDD6C9]'
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-base font-semibold">{badge.title}</h3>
                    </div>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {badge.description}
                    </p>
                    <p className="font-mono text-[11px] pt-1">
                      {isOwned ? 'Earned' : 'Locked'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
