import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { projectId, publicAnonKey } from '/utils/supabase/info';

interface ConsultationFormData {
  name: string;
  email: string;
  phone: string;
}

export function ConsultationForm() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<ConsultationFormData>();

  const onSubmit = async (data: ConsultationFormData) => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-2d218cf1/submit-consultation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Consultation request submitted successfully!');
        reset();
      } else {
        toast.error(result.error || 'Failed to submit consultation request.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('An unexpected error occurred.');
    }
  };

  return (
    <section className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tighter mb-4" style={{ fontFamily: "'Syncopate', sans-serif" }}>
            Get a Consult
          </h2>
          <p className="text-white/40 text-sm tracking-widest uppercase">
            Schedule a private viewing or technical briefing
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 bg-white/5 p-8 md:p-12 rounded-2xl border border-white/10 backdrop-blur-xl"
        >
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">Full Name</label>
            <input
              {...register('name', { required: true })}
              placeholder="Enzo Ferrari"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-red-600/50 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">Email Address</label>
            <input
              {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
              type="email"
              placeholder="enzo@ferrari.com"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-red-600/50 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">Phone Number</label>
            <input
              {...register('phone', { required: true })}
              type="tel"
              placeholder="+39 0536 949111"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-red-600/50 transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-900/50 text-white font-bold uppercase tracking-[0.3em] py-4 rounded-lg transition-all transform active:scale-[0.98] mt-4"
            style={{ fontSize: '12px' }}
          >
            {isSubmitting ? 'Processing...' : 'Submit Request'}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
