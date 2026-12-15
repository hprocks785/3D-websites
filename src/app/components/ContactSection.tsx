import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Copy, Check, ExternalLink } from 'lucide-react';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { PROFILE } from '../data/portfolioData';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ContactFormData>();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      toast.success('Email copied to clipboard');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error('Failed to copy email');
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2d218cf1/submit-consultation`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (response.ok) {
        toast.success('Message transmitted successfully!');
        reset();
      } else {
        toast.error(result.error || 'Failed to send message.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Unable to reach server — please email palharsh0705@gmail.com directly.');
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-red-500 font-bold uppercase tracking-[0.45em] text-[10px] block mb-3">
            06 // Connect
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tighter mb-4 italic"
            style={{ fontFamily: "'Syncopate', sans-serif" }}
          >
            Get In Touch
          </h2>
          <p className="text-white/40 text-xs md:text-sm tracking-widest uppercase">
            Open for Software Engineering roles, research collaborations & campus placements
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-red-500 mt-1 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-bold">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm text-white hover:text-red-400 transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-white/5 hover:bg-red-600/20 text-white/60 hover:text-white transition-colors cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-red-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-red-500 mt-1 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-bold">
                    Phone
                  </p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="text-sm text-white hover:text-red-400 transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-red-500 mt-1 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-bold">
                    Location
                  </p>
                  <p className="text-sm text-white/80">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-5 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-red-600/50 text-white text-xs uppercase tracking-[0.25em] font-bold transition-all"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-red-500" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-5 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-red-600/50 text-white text-xs uppercase tracking-[0.25em] font-bold transition-all"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-red-500" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-7 space-y-5 bg-white/5 p-8 md:p-10 rounded-2xl border border-white/10 backdrop-blur-xl"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">
                  Full Name
                </label>
                <input
                  {...register('name', { required: true })}
                  placeholder="Recruiter / Collaborator"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-red-600/50 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">
                  Email Address
                </label>
                <input
                  {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                  type="email"
                  placeholder="you@company.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-red-600/50 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">
                Phone / Organization (Optional)
              </label>
              <input
                {...register('phone')}
                placeholder="+91 ... / Company Name"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-red-600/50 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">
                Message
              </label>
              <textarea
                {...register('message', { required: true })}
                rows={4}
                placeholder="Share details about the SWE role, internship, or project..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-red-600/50 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-900/50 text-white font-bold uppercase tracking-[0.3em] py-4 rounded-lg transition-all transform active:scale-[0.98] cursor-pointer"
              style={{ fontSize: '12px' }}
            >
              {isSubmitting ? 'Transmitting...' : 'Send Message'}
            </button>
          </motion.form>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.25em] text-white/35">
          <span>© 2026 {PROFILE.name}</span>
          <span>B.Tech CSE · KIIT Bhubaneswar</span>
        </div>
      </div>
    </section>
  );
}
