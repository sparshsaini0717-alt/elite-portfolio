import React from 'react';
import { Trophy, Award, GitPullRequest, Medal, Star } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { achievementsData } from '../../data/achievements';

const iconMap = { Trophy, Award, GitPullRequest, Medal };

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Honors & Recognition"
          title="Major Engineering"
          highlightTitle="Achievements"
          subtitle="Hackathon victories, competitive coding ranks, open source milestones, and academic awards."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementsData.map((ach, idx) => {
            const IconComponent = iconMap[ach.icon] || Trophy;

            return (
              <GlassCard key={ach.id} delay={idx * 0.1} className="flex flex-col justify-between p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 shadow-lg shadow-amber-500/10">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="amber" className="text-[10px] uppercase font-bold">
                        {ach.category}
                      </Badge>
                      <span className="text-xs text-slate-400 font-mono">{ach.date}</span>
                    </div>

                    <h3 className="text-lg font-bold font-display text-white">{ach.title}</h3>
                    <p className="text-xs font-semibold text-slate-400">{ach.organization}</p>
                    <p className="text-xs text-slate-300 pt-2 leading-relaxed">{ach.description}</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 font-mono flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {ach.metric}
                  </span>
                </div>
              </GlassCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
