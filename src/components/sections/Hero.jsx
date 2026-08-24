import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles, Terminal, Award } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../ui/SocialIcons';
import { profileData } from '../../data/profile';
import { socialsData } from '../../data/socials';

export const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing Animation Logic
  useEffect(() => {
    const currentFullText = profileData.typedTitles[currentTextIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentFullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % profileData.typedTitles.length);
      } else {
        setDisplayedText(
          currentFullText.substring(0, displayedText.length + (isDeleting ? -1 : 1))
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTextIndex]);

  return (
    <section id="hero" className="min-h-screen pt-28 pb-20 flex items-center relative overflow-hidden aurora-bg">
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card border border-indigo-500/20 text-xs sm:text-sm font-semibold text-slate-300 shadow-lg shadow-indigo-500/5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>{profileData.availability}</span>
            </motion.div>

            {/* Main Gradient Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <h2 className="text-lg sm:text-xl font-medium text-indigo-400 tracking-wide font-display">
                Hello World, I'm <span className="font-bold text-white">{profileData.name}</span>
              </h2>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white leading-[1.1]">
                Architecting <br />
                <span className="text-gradient">Building Practical Software Solutions.</span>
              </h1>
            </motion.div>

            {/* Dynamic Typing Title Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-10 flex items-center gap-2 text-xl sm:text-2xl font-mono text-slate-300"
            >
              <Terminal className="w-6 h-6 text-indigo-400" />
              <span>{displayedText}</span>
              <span className="w-2.5 h-6 bg-indigo-500 animate-pulse" />
            </motion.div>

            {/* Short Bio Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed"
            >
              {profileData.shortBio}
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-95 transition-all group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#resume"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900/90 dark:bg-slate-900 border border-slate-800 text-slate-200 font-bold text-sm hover:border-indigo-500/50 hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-95 shadow-md"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 text-slate-300 font-semibold text-sm hover:text-white hover:border-slate-700 transition-all"
              >
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Animated Social Icon Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="pt-4 flex items-center gap-3 text-slate-400"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Connect:</span>
              <div className="flex items-center gap-2.5">
                {socialsData.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 text-slate-400 hover:text-white hover:border-indigo-500/40 hover:scale-110 transition-all shadow-sm ${social.color}`}
                    title={social.name}
                  >
                    {social.icon === 'Github' && <GithubIcon className="w-4 h-4" />}
                    {social.icon === 'Linkedin' && <LinkedinIcon className="w-4 h-4" />}
                    {social.icon === 'Twitter' && <TwitterIcon className="w-4 h-4" />}
                    {social.icon === 'Mail' && <Mail className="w-4 h-4" />}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Glowing Profile Image & Floating Cards */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96"
            >
              {/* Outer Animated Ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-500 opacity-40 blur-xl animate-spin-slow" />
              <div className="absolute inset-0 rounded-full bg-slate-900 border-2 border-indigo-500/30 overflow-hidden shadow-2xl">
                {/* Profile Image */}
                <img
                  src={profileData.avatarUrl}
                  alt={profileData.avatarAlt}
                  className="w-full h-full object-cover filter brightness-105 hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating Stat Badge Top Right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 glass-card px-4 py-3 rounded-2xl border border-indigo-500/30 shadow-xl flex items-center gap-3 backdrop-blur-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{profileData.yearsOfExperience}</div>
                  
                </div>
              </motion.div>

              {/* Floating Stat Badge Bottom Left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 glass-card px-4 py-3 rounded-2xl border border-purple-500/30 shadow-xl flex items-center gap-3 backdrop-blur-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{profileData.projectsCompleted}</div>
                  <div className="text-[11px] font-medium text-slate-400">Projects Delivered</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
