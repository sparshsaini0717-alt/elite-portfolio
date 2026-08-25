import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle2, Target, Sparkles, UserCheck, BookOpen, Compass } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { profileData } from '../../data/profile';


export const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="About Me"
          title="Academic Background &"
          highlightTitle="Current Focus"
          subtitle="A comprehensive overview of my degree, academic performance, technical strengths, learning goals, and career objective."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Academic & Personal Summary Card */}
          <div className="lg:col-span-7 space-y-6">
            <GlassCard className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                {/* Profile Image */}
  <img 
  src={import.meta.env.BASE_URL + 'profile.jpeg'} 
  alt={profileData.name}
  className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/30 shadow-md"
/>
                <div>
                  <h3 className="text-xl font-bold font-display text-white">{profileData.name}</h3>
                  <p className="text-xs text-indigo-400 font-mono">{profileData.title}</p>
                </div>
              </div>

              {/* Bio & Career Objective */}
              <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 font-display">Biography</h4>
                  <p>{profileData.shortBio}</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-display flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" /> Career Objective
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 italic">"{profileData.careerObjective}"</p>
                </div>
              </div>

              {/* Academic Overview Grid */}
              <div className="pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 font-display">Academic Background</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-medium text-slate-400">Degree & University</div>
                      <div className="text-sm font-semibold text-white">{profileData.education.degree}</div>
                      <div className="text-xs text-indigo-400 font-medium mt-0.5">{profileData.education.university}</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                    <Award className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-medium text-slate-400">Current CGPA & Graduation</div>
                      <div className="text-sm font-extrabold text-amber-400">{profileData.education.cgpa}</div>
                      <div className="text-xs text-slate-400 font-medium mt-0.5">Expected Graduation: {profileData.graduationYear}</div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Current Focus & Strengths */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Current Focus Card */}
            <GlassCard>
              <div className="flex items-center gap-2.5 mb-4 border-b border-slate-800 pb-3">
                <Compass className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold font-display text-white">Current Focus</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2 font-display flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Currently Learning
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {profileData.currentFocus.learning.map((item, idx) => (
                      <Badge key={idx} variant="indigo" className="text-xs py-1 px-2.5">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2 font-display flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" /> Actively Preparing For
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {profileData.currentFocus.preparingFor.map((item, idx) => (
                      <Badge key={idx} variant="purple" className="text-xs py-1 px-2.5">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Core Technical Strengths */}
            <GlassCard>
              <div className="flex items-center gap-2.5 mb-4">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-bold font-display text-white">Technical Strengths</h3>
              </div>
              <div className="space-y-2.5">
                {profileData.strengths.map((strength, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 text-xs sm:text-sm font-medium text-slate-300 hover:border-indigo-500/30 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

          </div>

        </div>
      </div>
    </section>
  );
};
