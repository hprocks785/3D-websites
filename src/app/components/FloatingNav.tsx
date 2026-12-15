import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Leadership', id: 'leadership' },
  { label: 'Contact', id: 'contact' },
];

export function FloatingNav() {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.65);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy email');
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-5xl bg-black/80 border border-white/10 backdrop-blur-xl rounded-2xl px-4 md:px-6 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.7)]"
        >
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 text-white hover:text-red-500 transition-colors cursor-pointer"
              title="Back to 3D Showcase"
            >
              <span
                className="text-sm font-black italic tracking-tighter"
                style={{ fontFamily: "'Syncopate', sans-serif" }}
              >
                HP
              </span>
              <ArrowUp className="w-3.5 h-3.5 text-red-500" />
            </button>

            <nav className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-[10px] uppercase tracking-[0.28em] font-bold text-white/60 hover:text-red-500 transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-red-600/15 border border-red-600/35 text-red-400 hover:bg-red-600 hover:text-white transition-all text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
