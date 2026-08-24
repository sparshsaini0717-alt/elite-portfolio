import React from 'react';
import { ExternalLink, Star, CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';

export const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  const { caseStudy } = project;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={project.title}>
      <div className="space-y-8">
        
        {/* Banner Image */}
        <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-800">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Quick Metrics Overlay */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
            {project.metrics?.map((m, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-700/80 text-xs font-bold text-indigo-300 backdrop-blur-md"
              >
                ⚡ {m}
              </span>
            ))}
          </div>
        </div>

        {/* Tech Stack Chips */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-display">Technology Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="indigo" className="py-1 px-3 text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Case Study Overview */}
        {caseStudy && (
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-400 mb-2 font-display">Executive Case Study Overview</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{caseStudy.overview}</p>
            </div>

            {/* Key Features List */}
            {caseStudy.keyFeatures && (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white font-display flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> Key Architectures & Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {caseStudy.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Engineering Challenges & Solutions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {caseStudy.challenges && (
                <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-2">
                  <h5 className="text-xs font-bold uppercase text-rose-400 font-display flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> Core Challenge
                  </h5>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {caseStudy.challenges.map((c, idx) => (
                      <li key={idx}>• {c}</li>
                    ))}
                  </ul>
                </div>
              )}

              {caseStudy.solutions && (
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                  <h5 className="text-xs font-bold uppercase text-emerald-400 font-display flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4" /> Engineering Solution
                  </h5>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {caseStudy.solutions.map((s, idx) => (
                      <li key={idx}>• {s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-opacity"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demonstration
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs hover:bg-slate-700 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              Source Repository
            </a>
          )}
        </div>

      </div>
    </Modal>
  );
};
