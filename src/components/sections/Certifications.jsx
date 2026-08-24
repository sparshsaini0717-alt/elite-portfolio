import React from 'react';
import { Cloud, Code, Server, Brain, ExternalLink, Calendar, ShieldCheck } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { certificationsData } from '../../data/certifications';

const iconMap = { Cloud, Code, Server, Brain };

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Verified Credentials"
          title="Certifications &"
          highlightTitle="Accreditations"
          subtitle="Industry verified professional certifications in cloud architecture, full-stack development, and machine learning."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert, idx) => {
            const IconComponent = iconMap[cert.icon] || ShieldCheck;

            return (
              <GlassCard key={cert.id} delay={idx * 0.1} className="flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 shadow-lg">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-800 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-indigo-400" />
                      {cert.issueDate}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-display text-white">{cert.name}</h3>
                  <p className="text-xs font-semibold text-indigo-400 mt-1">{cert.organization}</p>
                  <p className="text-xs text-slate-500 font-mono mt-1">ID: {cert.credentialId}</p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsBadge.map((b) => (
                      <Badge key={b} variant="neutral" className="text-[11px]">
                        {b}
                      </Badge>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Expires: {cert.expirationDate}</span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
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
