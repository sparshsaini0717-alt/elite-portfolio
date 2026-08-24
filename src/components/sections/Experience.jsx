import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { experienceData } from '../../data/experience';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Work & Engineering History"
          title="Professional"
          highlightTitle="Experience"
          subtitle="Career trajectory, senior engineering roles, leadership milestones, and tech stacks."
        />

        <div className="max-w-4xl mx-auto space-y-8">
          {experienceData.map((exp, idx) => (
            <GlassCard key={exp.id} delay={idx * 0.15} className="p-6 sm:p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold font-display text-white">{exp.role}</h3>
                    {exp.current && (
                      <Badge variant="emerald" className="animate-pulse">Present</Badge>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-indigo-400 mt-1 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-indigo-400" />
                    <span>{exp.company}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-xs text-slate-400 font-normal flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {exp.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-400 bg-slate-900/80 px-3.5 py-1.5 rounded-xl border border-slate-800">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              <p className="text-sm text-slate-300 mb-4 leading-relaxed font-normal">
                {exp.summary}
              </p>

              {/* Highlights List */}
              <div className="space-y-2.5 mb-6">
                {exp.highlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.techStack.map((tech) => (
                  <Badge key={tech} variant="indigo" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
};
