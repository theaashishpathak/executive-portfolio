import { useState, ComponentType } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, TrendingUp, Users, Sparkles, Heart, ShieldCheck, Compass, Briefcase, Coins } from 'lucide-react';
import { skills } from '../data';

// Map icon strings to Lucide components
const iconMap: Record<string, ComponentType<any>> = {
  Award,
  TrendingUp,
  Users,
  Sparkles,
  Heart,
  ShieldCheck,
  Compass,
  Briefcase,
  Coins
};

type FilterCategory = 'all' | 'strategy' | 'talent' | 'culture' | 'development' | 'operations';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');

  const filteredSkills = skills.filter(
    (skill) => activeCategory === 'all' || skill.category === activeCategory
  );

  const categories: { label: string; value: FilterCategory }[] = [
    { label: 'All Domains', value: 'all' },
    { label: 'Org Strategy', value: 'strategy' },
    { label: 'Talent Strategy', value: 'talent' },
    { label: 'Corporate Culture', value: 'culture' },
    { label: 'Leadership Dev', value: 'development' },
    { label: 'Operations & Comp', value: 'operations' }
  ];

  return (
    <section id="skills" className="py-24 bg-surface-bright overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header with Category Filters */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8 mb-16">
          <div>
            <h2 className="font-display text-4xl lg:text-5xl font-normal tracking-tight text-on-surface mb-3">Core Competency Matrix</h2>
            <p className="text-on-surface-variant font-sans text-base max-w-xl">A balanced framework of leadership expertise, cultural transformation, and human capital engineering.</p>
          </div>

          {/* Interactive Category Tabs */}
          <div className="flex flex-wrap gap-2 lg:max-w-xl justify-start lg:justify-end">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat.value
                    ? 'bg-primary text-white shadow-soft-glow'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Card Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const IconComponent = iconMap[skill.iconType] || Award;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={skill.id}
                  className="p-6 bg-surface-container-lowest border border-outline-variant/30 rounded-[1.5rem] shadow-soft-glow hover:-translate-y-1.5 transition-all duration-300 group flex flex-col items-center text-center hover:shadow-md"
                >
                  <div className="w-14 h-14 rounded-full bg-surface-container mb-4 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  
                  <h5 className="font-medium font-display text-base text-on-surface mb-2 h-12 flex items-center justify-center">
                    {skill.name}
                  </h5>
                  
                  <span className="text-[10px] text-on-surface-variant font-semibold uppercase tracking-widest">
                    Expertise: {skill.proficiency}%
                  </span>

                  {/* Level progress indicator bar */}
                  <div className="w-full bg-surface-container h-1 rounded-full mt-4 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="bg-primary h-full"
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Informative Footer Box inside Skills */}
        <div className="mt-12 p-6 bg-surface-container-low/60 rounded-2xl border border-outline-variant/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="text-xs text-on-surface-variant leading-relaxed max-w-2xl">
            🤝 <strong>Leadership Philosophy:</strong> I design talent solutions and workplace cultures built on deep empathy, systemic clarity, and a measurable focus on performance and business synergy.
          </span>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="shrink-0 text-xs font-semibold text-primary hover:underline cursor-pointer tracking-wider uppercase"
          >
            Request custom consultation &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}
