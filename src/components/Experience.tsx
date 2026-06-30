import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';
import { experiences } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-surface-bright overflow-hidden border-t border-outline-variant/20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-20 space-y-3">
          <h2 className="font-display text-4xl lg:text-5xl font-normal tracking-tight text-on-surface">Executive Trajectory</h2>
          <p className="text-on-surface-variant font-sans text-sm uppercase tracking-widest">A legacy of organizational integration &amp; people transformation</p>
        </div>

        {/* Timeline Path */}
        <div className="relative space-y-16 md:space-y-24 before:absolute before:inset-0 before:left-5 before:md:left-1/2 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-outline-variant/30 before:to-transparent">
          
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row md:justify-between items-start md:items-center w-full group ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Milestone Node */}
                <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant/30 bg-surface-bright shadow-soft-glow z-10">
                  <span className={`w-2.5 h-2.5 rounded-full ${isEven ? 'bg-primary' : 'bg-secondary'} transition-transform duration-300 group-hover:scale-125`} />
                </div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-[calc(100%-3rem)] ml-12 md:ml-0 md:w-[calc(50%-2.5rem)] p-8 rounded-[1.5rem] bg-surface-container border border-outline-variant/30 shadow-soft-glow hover:shadow-md transition-shadow duration-300"
                >
                  {/* Card Header Info */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className={`text-xs uppercase tracking-widest font-sans font-semibold flex items-center gap-1.5 ${isEven ? 'text-primary' : 'text-secondary'}`}>
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    {exp.current && (
                      <span className="bg-primary text-white text-[9px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        Active Role
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-normal text-on-surface mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-on-surface-variant font-sans text-sm mb-4 tracking-wide font-medium">
                    {exp.company}
                  </p>

                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6 font-sans">
                    {exp.description}
                  </p>

                  {/* Custom Champagne Gold dots on Accomplishments */}
                  <ul className="space-y-3 mb-6 text-xs text-on-surface-variant pl-1 leading-relaxed">
                    {exp.bulletPoints.map((point, index) => (
                      <li key={index} className="flex items-start">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-outline-variant/60 mr-2.5 shrink-0 mt-1.5" />
                        <span className="font-sans">{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Strategic Competencies for this Role */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-outline-variant/20">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-sans font-semibold uppercase tracking-widest px-2.5 py-1.5 bg-surface-container-high text-on-surface-variant rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
                
                {/* Spacer on desktop */}
                <div className="hidden md:block w-[calc(50%-2.5rem)]" />
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
