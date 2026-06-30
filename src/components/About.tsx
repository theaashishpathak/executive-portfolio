import { motion } from 'motion/react';
import { Network, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-surface-bright overflow-hidden border-t border-outline-variant/20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Heading and Stats */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="font-display text-4xl sm:text-5xl font-normal text-on-surface tracking-tight leading-tight">
                Unlocking leadership <br /> &amp; organizational potential.
              </h2>
              <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
                With over 12 years of executive advisory and human capital leadership experience, I bridge the gap between high-performance business directives and empathetic workplace development. My philosophy centers on <strong className="text-primary font-semibold">"Quiet Luxury" in people strategy</strong>—where organizational structures run seamlessly, core values are authentic, and complexity is simplified through clear accountability frameworks.
              </p>
            </motion.div>
 
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-6 max-w-xl">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="p-6 bg-surface-container rounded-[1.5rem] border border-outline-variant/20 shadow-soft-glow"
              >
                <h4 className="text-primary font-display font-medium text-3xl sm:text-4xl">98%</h4>
                <p className="text-on-surface-variant font-sans font-medium text-[10px] mt-2 uppercase tracking-widest">Leadership Retention</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="p-6 bg-surface-container rounded-[1.5rem] border border-outline-variant/20 shadow-soft-glow"
              >
                <h4 className="text-secondary font-display font-medium text-3xl sm:text-4xl">15+</h4>
                <p className="text-on-surface-variant font-sans font-medium text-[10px] mt-2 uppercase tracking-widest">M&amp;A Cult Integration</p>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Skill Pillars */}
          <div className="lg:col-span-5 grid gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-8 bg-surface-container hover:bg-surface-container-high border border-outline-variant/20 rounded-[2rem] flex items-start gap-6 group shadow-soft-glow hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-all group-hover:scale-105">
                <Network className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div>
                <h5 className="font-medium text-lg text-on-surface font-display mb-2">Systems &amp; Org Architecture</h5>
                <p className="text-on-surface-variant text-sm leading-relaxed font-sans">
                  Designing global team topologies and governance frameworks that streamline communication channels, flatten reporting lines, and boost execution speed.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-8 bg-surface-container hover:bg-surface-container-high border border-outline-variant/20 rounded-[2rem] flex items-start gap-6 group shadow-soft-glow hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0 transition-all group-hover:scale-105">
                <Award className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div>
                <h5 className="font-medium text-lg text-on-surface font-display mb-2">Succession &amp; Tal-Dev</h5>
                <p className="text-on-surface-variant text-sm leading-relaxed font-sans">
                  Crafting structured board-level succession metrics and customized leadership calibration systems to retain talent and de-risk operations.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
