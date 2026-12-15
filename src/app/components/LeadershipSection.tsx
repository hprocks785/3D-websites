import { motion } from 'motion/react';
import { Shield, Users } from 'lucide-react';
import { LEADERSHIP } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-[550px] h-[350px] bg-red-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="05 // Pit Crew & Community"
          title="Leadership & Activities"
          subtitle="Technical chapters, administration & social outreach"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEADERSHIP.map((item, idx) => (
            <motion.div
              key={item.organization}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:border-red-600/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-red-600/15 border border-red-600/30 text-red-400 text-[9px] uppercase tracking-[0.25em] font-bold">
                    {item.role}
                  </span>
                  <Shield className="w-4 h-4 text-white/25 shrink-0" />
                </div>

                <h3 className="text-lg font-bold text-white leading-snug mb-1.5">
                  {item.organization}
                </h3>

                <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">
                  {item.domain}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-start gap-2.5 text-sm text-gray-300 font-light leading-relaxed">
                <Users className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                <span>{item.description}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
