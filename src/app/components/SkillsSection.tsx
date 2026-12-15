import { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-0 right-1/4 w-[500px] h-[350px] bg-red-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="[&>div]:mb-0">
            <SectionHeader
              eyebrow="04 // Tech Telemetry"
              title="Skills & Stack"
              subtitle="Languages, systems, databases & AI/ML"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg text-[10px] uppercase tracking-[0.25em] font-bold transition-all cursor-pointer border ${
                activeTab === 'all'
                  ? 'bg-red-600 text-white border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.4)]'
                  : 'bg-white/5 text-white/50 border-white/10 hover:text-white hover:border-white/25'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const active = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-4 py-2 rounded-lg text-[10px] uppercase tracking-[0.25em] font-bold transition-all cursor-pointer border ${
                    active
                      ? 'bg-red-600 text-white border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.4)]'
                      : 'bg-white/5 text-white/50 border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-red-600/35 transition-colors"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] uppercase tracking-[0.3em] text-red-500 font-bold">
                  {category.name}
                </span>
                <Cpu className="w-4 h-4 text-white/25" />
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.items.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.04, borderColor: 'rgba(220, 38, 38, 0.6)' }}
                    className="px-3.5 py-2 rounded-lg bg-black/45 border border-white/10 text-xs text-gray-200 font-medium transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
