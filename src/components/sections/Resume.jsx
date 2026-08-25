import React from 'react';
import { Download, ExternalLink, FileText, CheckCircle2, Calendar, Sparkles } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { resumeData } from '../../data/resume';

export const Resume = () => {
  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Curriculum Vitae"
          title="Executive Resume"
          highlightTitle="Overview"
          subtitle="Preview my structured resume summary or download the full high-resolution PDF document."
        />

        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-6 sm:p-10 space-y-8">
            
            {/* Top Bar with Actions */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-white">Curriculum Vitae</h3>
                  <div className="text-xs text-slate-400 font-mono mt-0.5 flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-indigo-400" /> Updated: {resumeData.lastUpdated}
                    </span>
                    <span>•</span>
                    <span>{resumeData.version}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`${import.meta.env.BASE_URL}${resumeData.pdfUrl}`}
                  download={resumeData.filename}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-opacity"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={`${import.meta.env.BASE_URL}${resumeData.pdfUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-bold text-xs hover:border-slate-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open in Tab</span>
                </a>
              </div>
            </div>

            {/* Resume Summary Paragraph */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-display">Executive Summary</h4>
              <p className="text-sm text-slate-300 leading-relaxed">{resumeData.summary}</p>
            </div>

            {/* Key Sections Preview Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {resumeData.keySections.map((sec, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <h4 className="text-sm font-bold font-display text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" /> {sec.title}
                  </h4>
                  <ul className="space-y-2">
                    {sec.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Footer Note on replacing resume */}
            

          </GlassCard>
        </div>

      </div>
    </section>
  );
};
