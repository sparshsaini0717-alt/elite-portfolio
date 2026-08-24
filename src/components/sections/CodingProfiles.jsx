import React from 'react';
import { Code2, Terminal, Utensils, Cpu, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { codingProfilesData } from '../../data/codingProfiles';

const iconMap = { Github: GithubIcon, Linkedin: LinkedinIcon, Code2, Terminal, Utensils, Cpu };

export const CodingProfiles = () => {
  return (
    <section id="profiles" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Public Developer Stats"
          title="Coding & Professional"
          highlightTitle="Profiles"
          subtitle="Verifiable metrics across major developer networks and competitive programming arenas."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {codingProfilesData.map((profile, idx) => {
            const IconComponent = iconMap[profile.icon] || Code2;

            return (
              <GlassCard key={profile.id} delay={idx * 0.08} className="flex flex-col justify-between space-y-4">
                <div>
                  {/* Platform Header */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white shadow-inner">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold font-display text-white">{profile.platform}</h3>
                        <p className="text-xs font-mono text-slate-400">{profile.username}</p>
                      </div>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-2 py-3 bg-slate-900/60 rounded-xl border border-slate-800/80 px-3">
                    {profile.stats.map((st, sIdx) => (
                      <div key={sIdx} className="text-center">
                        <div className="text-xs sm:text-sm font-extrabold font-mono text-indigo-400">{st.value}</div>
                        <div className="text-[10px] text-slate-400 font-medium truncate mt-0.5">{st.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visit Button */}
                <a
                  href={profile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200 hover:text-white hover:border-indigo-500/40 transition-colors"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

              </GlassCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
