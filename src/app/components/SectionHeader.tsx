import { motion } from 'motion/react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true, margin: '-80px' }}
      className="mb-14"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-px bg-red-600" />
        <span className="text-red-500 font-bold uppercase tracking-[0.45em] text-[10px]">
          {eyebrow}
        </span>
      </div>
      <h2
        className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter"
        style={{ fontFamily: "'Syncopate', sans-serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-white/45 text-xs md:text-sm tracking-[0.25em] uppercase mt-3">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
