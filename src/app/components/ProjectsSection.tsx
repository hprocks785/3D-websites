import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Layers, X, CheckCircle2 } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORIES = ['All', 'AI & APIs', 'Web & Cyber'] as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden"
    >
      <div className="absolute -bottom-24 left-1/3 w-[650px] h-[350px] bg-red-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="[&>div]:mb-0">
            <SectionHeader
              eyebrow="03 // Engineering Builds"
              title="Featured Projects"
              subtitle="Research pipelines & web systems"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-[10px] uppercase tracking-[0.25em] font-bold transition-all cursor-pointer border ${
                    active
                      ? 'bg-red-600 text-white border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.4)]'
                      : 'bg-white/5 text-white/50 border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl hover:border-red-600/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-red-500 font-bold">
                    {project.category}
                  </span>
                  <Layers className="w-4 h-4 text-white/30 group-hover:text-red-500 transition-colors" />
                </div>

                <h3
                  className="text-xl md:text-2xl font-black text-white italic uppercase tracking-tight mb-2"
                  style={{ fontFamily: "'Syncopate', sans-serif" }}
                >
                  {project.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.25em] text-white/45 mb-6">
                  {project.subtitle}
                </p>

                <ul className="space-y-3 mb-8">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-300 font-light leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md bg-black/40 border border-white/10 text-[11px] text-white/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveProject(project)}
                  className="w-full py-3.5 px-5 rounded-xl bg-white/5 hover:bg-red-600 text-white border border-white/10 hover:border-red-600 transition-all flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.3em] font-bold cursor-pointer"
                >
                  Inspect Architecture
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Architecture Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 flex items-center justify-center p-6 z-50 bg-black/80 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-950 border border-red-600/25 p-8 md:p-10 rounded-[2rem] max-w-xl w-full shadow-[0_0_80px_rgba(255,0,0,0.18)] relative"
            >
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-6 right-6 p-2.5 rounded-full hover:bg-white/10 transition-colors text-white/50 hover:text-white cursor-pointer"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-red-600" />
                  <span className="text-red-500 font-bold uppercase tracking-[0.4em] text-[10px]">
                    {activeProject.category}
                  </span>
                </div>

                <h3
                  className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tight"
                  style={{ fontFamily: "'Syncopate', sans-serif" }}
                >
                  {activeProject.title}
                </h3>

                <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light">
                  {activeProject.architectureSummary}
                </p>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold mb-3">
                    Key Deliverables
                  </p>
                  <div className="space-y-2">
                    {activeProject.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2.5 text-sm text-white/80">
                        <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-red-600/15 border border-red-600/30 text-red-400 text-[10px] uppercase tracking-[0.2em] font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
