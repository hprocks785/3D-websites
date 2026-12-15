import { motion } from 'motion/react';
import { GraduationCap, MapPin, Award, BookOpen } from 'lucide-react';
import { EDUCATION, PROFILE, TELEMETRY_STATS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function AboutEducationSection() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-24 left-1/4 w-[600px] h-[350px] bg-red-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="01 // Driver Profile"
          title="About & Education"
          subtitle="Engineering precision meets machine learning research"
        />

        {/* Telemetry Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {TELEMETRY_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:border-red-600/40 transition-colors"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold mb-2">
                {stat.label}
              </p>
              <p
                className="text-2xl md:text-3xl font-black text-white italic tracking-tight"
                style={{ fontFamily: "'Syncopate', sans-serif" }}
              >
                {stat.value}
              </p>
              <p className="text-xs text-red-400/80 mt-2">{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Summary + Education Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-red-500 text-[10px] uppercase tracking-[0.35em] font-bold mb-4">
                <Award className="w-4 h-4" />
                <span>Executive Summary</span>
              </div>
              <p className="text-gray-300 text-base leading-relaxed font-light">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                {PROFILE.location}
              </span>
              <span className="px-3 py-1 rounded-full bg-red-600/15 border border-red-600/30 text-red-400 text-[10px] uppercase tracking-[0.2em] font-bold">
                Campus Placements
              </span>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl relative overflow-hidden"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-red-500 text-[10px] uppercase tracking-[0.35em] font-bold mb-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>{EDUCATION.period}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  {EDUCATION.institution}
                </h3>
                <p className="text-white/60 text-sm mt-1">{EDUCATION.degree}</p>
              </div>

              <div className="text-right bg-black/40 border border-red-600/30 rounded-xl px-4 py-2.5">
                <span className="block text-[9px] uppercase tracking-[0.25em] text-white/40">
                  Current CGPA
                </span>
                <span
                  className="text-xl font-black text-white italic"
                  style={{ fontFamily: "'Syncopate', sans-serif" }}
                >
                  {EDUCATION.cgpa}
                </span>
              </div>
            </div>

            {/* Coursework */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold mb-3">
                <BookOpen className="w-3.5 h-3.5 text-red-500" />
                <span>Relevant Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {EDUCATION.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Schooling */}
            <div className="pt-5 border-t border-white/10 flex flex-wrap gap-6">
              {EDUCATION.schooling.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-bold">
                    {item.label}
                  </span>
                  <span className="text-sm font-bold text-white bg-white/5 border border-white/10 px-3 py-1 rounded-md">
                    {item.score}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
