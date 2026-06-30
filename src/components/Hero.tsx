import { motion } from 'motion/react';
import { Award, Users, Mail, Star, Sparkles } from 'lucide-react';
import { portraitImage } from '../data';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen pt-28 pb-16 flex items-center hero-gradient overflow-hidden relative bg-surface-bright">
      <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        
        {/* Left Side: Text and CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div>
            <span className="text-primary font-sans font-semibold tracking-widest text-[10px] uppercase bg-surface-container-high/40 border border-outline-variant/30 px-4 py-2 rounded-full inline-block">
              Available for Advisory &amp; Board Roles
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-normal mt-6 mb-6 text-on-surface tracking-tight leading-[1.1]">
              Eléonore <br className="hidden sm:inline" /> Haut-Rhin.
            </h1>
            <p className="font-sans text-base sm:text-lg text-on-surface-variant max-w-lg leading-relaxed">
              Strategic Human Capital Leader &amp; C-Suite Advisor. Architecting global organizational agility, executive talent pipelines, and values-driven workplace cultures for enterprise institutions.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-primary text-white rounded-full font-sans font-semibold uppercase tracking-wider text-xs shadow-soft-glow hover:bg-on-surface hover:text-surface-bright transition-all active:scale-95 cursor-pointer"
            >
              Strategic Case Studies
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-surface-container-high text-on-surface rounded-full font-sans font-semibold uppercase tracking-wider text-xs hover:bg-surface-container-highest transition-all active:scale-95 cursor-pointer"
            >
              Request Consultation
            </button>
          </div>

          <div className="flex gap-6 pt-4 border-t border-outline-variant/20 max-w-xs">
            <button
              onClick={() => scrollToSection('experience')}
              className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              aria-label="View executive milestones"
            >
              <Users className="w-5 h-5 stroke-[1.5]" />
            </button>
            <button
              onClick={() => scrollToSection('skills')}
              className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              aria-label="View core competencies"
            >
              <Award className="w-5 h-5 stroke-[1.5]" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              aria-label="Inquire connection"
            >
              <Mail className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </motion.div>

        {/* Right Side: Portrait and Floating Badges */}
        <div className="relative flex justify-center items-center">
          {/* Subtle background glow effect */}
          <div className="absolute -z-10 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-tertiary/5 blur-3xl animate-pulse" />
          
          {/* Main Portrait Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden border-[1px] border-outline-variant/30 shadow-soft-glow shrink-0 bg-surface-container"
          >
            <img
              className="w-full h-full object-cover select-none filter contrast-[1.02] saturate-[0.98]"
              src={portraitImage}
              alt="Eléonore Haut-Rhin Executive Portrait"
            />
          </motion.div>

          {/* Floating Badge 1: C-Suite Advisor */}
          <motion.div
            initial={{ x: 20, y: -20, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 80 }}
            className="absolute -top-4 right-2 sm:right-6 bg-surface-bright/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-soft-glow border border-outline-variant/30 flex items-center gap-2.5 animate-float"
          >
            <div className="p-1 rounded-full bg-tertiary/10 text-tertiary shrink-0">
              <Star className="w-3.5 h-3.5 fill-tertiary" />
            </div>
            <span className="font-sans font-medium text-xs text-on-surface uppercase tracking-wider">C-Suite Advisor</span>
          </motion.div>

          {/* Floating Badge 2: M&A Integrations */}
          <motion.div
            initial={{ x: -20, y: 20, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 80 }}
            className="absolute -bottom-4 left-2 sm:left-6 bg-surface-bright/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-soft-glow border border-outline-variant/30 flex items-center gap-2.5 animate-float [animation-delay:3s]"
          >
            <div className="p-1 rounded-full bg-primary/10 text-primary shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="font-sans font-medium text-xs text-on-surface uppercase tracking-wider">M&amp;A Integration</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
