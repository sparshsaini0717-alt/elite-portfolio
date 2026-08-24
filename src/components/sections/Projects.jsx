import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ExternalLink, BookOpen, Star, SlidersHorizontal, Sparkles } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { ProjectModal } from './ProjectModal';
import { projectsCategories, projectsData } from '../../data/projects';

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'newest', 'rating'
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Filter & Search & Sort Logic
  const filteredProjects = projectsData
    .filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === '' ||
        project.title.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.date) - new Date(a.date);
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      // Default: featured first
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Featured Engineering"
          title="Flagship Software"
          highlightTitle="Projects & Case Studies"
          subtitle="Explore interactive architectural builds, full-stack applications, and real-time streaming engines."
        />

        {/* Filter Controls Bar */}
        <div className="space-y-6 mb-12">
          
          {/* Top Row: Search Input & Sort Dropdown */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by title, tech stack (e.g. React, Go)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/60 transition-colors"
              />
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-semibold text-slate-400">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort projects by category"
                className="bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="newest">Newest Release</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

          </div>

          {/* Bottom Row: Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {projectsCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all backdrop-blur-md ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20 border border-indigo-400/30'
                    : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-2xl glass-card border border-slate-800">
            <p className="text-slate-400 text-base">No projects match your current search query or category filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 text-xs font-bold text-indigo-400 underline hover:text-indigo-300"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <GlassCard key={project.id} delay={idx * 0.1} className="flex flex-col h-full group p-0 overflow-hidden">
                
                {/* Image Container with Hover Zoom */}
                <div className="relative h-48 sm:h-52 overflow-hidden border-b border-slate-800/80">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  {/* Featured Badge */}
                  {project.featured && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-indigo-500/90 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-lg backdrop-blur-md flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Featured
                    </span>
                  )}

                  {/* Rating Tag */}
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/80 text-amber-400 text-xs font-bold backdrop-blur-md border border-slate-800 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400" /> {project.rating}
                  </span>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider font-mono">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-bold font-display text-white group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 line-clamp-3 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="neutral" className="text-[11px]">
                        {tech}
                      </Badge>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[10px] font-semibold text-slate-500 self-center">
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Case Study</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                          title="Source Code"
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}
                      
                    </div>
                  </div>

                </div>

              </GlassCard>
            ))}
          </div>
        )}

        {/* Case Study Modal Window */}
        <ProjectModal
          project={activeModalProject}
          isOpen={!!activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />

      </div>
    </section>
  );
};
