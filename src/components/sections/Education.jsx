import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { educationData } from '../../data/education';

export const Education = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Academic Timeline"
          title="Education &"
          highlightTitle="Qualifications"
          subtitle="Formal academic degrees, honors, and computer science coursework."
        />

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Timeline Center Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-slate-800 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={item.id} className="relative flex flex-col sm:flex-row items-center">
                  
                  {/* Timeline Node Point */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-2 border-indigo-500 shadow-lg shadow-indigo-500/30 flex items-center justify-center text-indigo-400 z-10 mb-4 sm:mb-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  {/* Card Content Container */}
                  <div className={`w-full sm:w-[calc(50%-2rem)] ${isEven ? 'sm:mr-auto sm:text-right' : 'sm:ml-auto sm:text-left'}`}>
                    <GlassCard delay={index * 0.15}>
                      {/* Header Info */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 font-mono">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.duration}
                        </span>
                        <Badge variant="emerald">{item.grade}</Badge>
                      </div>

                      <h3 className="text-xl font-bold font-display text-white">{item.degree}</h3>
                      <div className="text-sm font-semibold text-slate-300 mt-1 flex items-center gap-1.5 justify-start sm:justify-start">
                        <span>{item.institution}</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-xs text-slate-400 font-normal flex items-center gap-0.5">
                          <MapPin className="w-3 h-3" /> {item.location}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Honors Badge */}
                      {item.honors && (
                        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
                          <Award className="w-3.5 h-3.5" />
                          <span>{item.honors}</span>
                        </div>
                      )}

                      {/* Key Coursework */}
                      {item.keyCourses && (
                        <div className="mt-4 pt-3 border-t border-slate-800/80">
                          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-display flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                            Key Coursework
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {item.keyCourses.map((course, cIdx) => (
                              <Badge key={cIdx} variant="neutral" className="text-[11px]">
                                {course}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </GlassCard>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
