import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, UserCheck } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-1/2 right-0 w-[500px] h-[400px] bg-red-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="02 // Track Record"
          title="Research Experience"
          subtitle="Applied machine learning & deep learning in an academic lab"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={`${exp.organization}-${idx}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-10 backdrop-blur-xl hover:border-red-600/35 transition-colors relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-red-600 via-red-600/40 to-transparent" />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-red-500 text-[10px] uppercase tracking-[0.35em] font-bold mb-2">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>{exp.department}</span>
                  </div>
                  <h3
                    className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tight"
                    style={{ fontFamily: "'Syncopate', sans-serif" }}
                  >
                    {exp.role}
                  </h3>
                  <p className="text-white/80 text-base font-medium mt-1">
                    {exp.organization}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-2 md:items-end text-xs text-white/50">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80">
                    <Calendar className="w-3.5 h-3.5 text-red-500" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-white/60 mb-6 bg-black/30 border border-white/10 rounded-xl px-4 py-3">
                <UserCheck className="w-4 h-4 text-red-500 shrink-0" />
                <span>
                  Supervised by <strong className="text-white">{exp.mentor}</strong>
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 font-light leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-red-600/10 border border-red-600/25 text-red-400 text-[10px] uppercase tracking-[0.2em] font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
