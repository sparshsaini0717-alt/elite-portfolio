import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2, FileCode, Cpu, Terminal, Layout, Palette, Sparkles, Layers,
  Server, Zap, Network, Database, HardDrive, Box, Bot, Brain, Cloud,
  Container, Workflow, GitBranch, Wrench
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { skillCategories, skillsData } from '../../data/skills';

// Icon Map Resolver
const iconMap = {
  Code2, FileCode, Cpu, Terminal, Layout, Palette, Sparkles, Layers,
  Server, Zap, Network, Database, HardDrive, Box, Bot, Brain, Cloud,
  Container, Workflow, GitBranch, Wrench
};

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? skillsData
    : skillsData.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Technical Competencies"
          title="Skills &"
          highlightTitle="Domain Expertise"
          subtitle="Interactive taxonomy of core programming languages, frameworks, AI tools, databases, and DevOps infrastructure."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {skillCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all backdrop-blur-md ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                  : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => {
            const IconComponent = iconMap[skill.icon] || Code2;

            return (
              <GlassCard key={skill.name} delay={index * 0.05}>
                <div className="flex items-start gap-4">
                  {/* Icon Node */}
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0 shadow-inner">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold font-display text-white truncate">{skill.name}</h3>
                      <span className="text-[11px] font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                        {skill.level}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {skill.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mt-4 space-y-1">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                        <span>Proficiency</span>
                        <span className="text-indigo-400 font-mono">{skill.proficiency}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800/80 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full"
                        />
                      </div>
                    </div>

                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
