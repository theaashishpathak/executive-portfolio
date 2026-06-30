import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ArrowUpRight, Compass, Target } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-900/40 backdrop-blur-md transition-opacity"
        />

        {/* Modal wrap */}
        <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 15 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
            className="relative transform overflow-hidden rounded-[1.5rem] bg-surface-bright text-left shadow-soft-glow transition-all sm:my-8 w-full max-w-3xl border border-outline-variant/30"
          >
            {/* Image banner */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden border-b border-outline-variant/20">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-surface-bright/15 backdrop-blur-md text-white hover:bg-surface-bright/25 transition-all active:scale-95 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="absolute bottom-6 left-8 right-8">
                <span className="px-3 py-1.5 bg-primary text-white rounded-full text-[9px] font-sans font-semibold uppercase tracking-widest">
                  {project.category}
                </span>
                <h3 className="text-3xl font-normal font-display text-white mt-4 tracking-tight" id="modal-title">
                  {project.name}
                </h3>
              </div>
            </div>

            {/* Content area */}
            <div className="p-8 space-y-8">
              {/* Short summary and metadata */}
              <div className="flex flex-col sm:flex-row justify-between gap-6 pb-6 border-b border-outline-variant/20">
                <div className="space-y-2 max-w-lg">
                  <h4 className="text-[10px] font-sans font-semibold uppercase tracking-widest text-primary">Strategic Overview</h4>
                  <p className="text-on-surface-variant font-sans text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="shrink-0 space-y-4">
                  <div className="text-xs">
                    <span className="block font-sans font-semibold uppercase tracking-widest text-[9px] text-on-surface-variant mb-1">Fiscal Year</span>
                    <span className="text-on-surface font-sans font-medium text-sm">{project.year || "2023"}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                        const el = document.getElementById('contact');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-primary text-white text-xs font-sans font-semibold uppercase tracking-widest rounded-full hover:bg-on-surface hover:text-surface-bright transition-all"
                    >
                      Inquire Details <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Challenge vs Solution */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-secondary">
                    <Target className="w-4 h-4 stroke-[1.5]" />
                    <h5 className="font-medium text-base font-display">The Challenge</h5>
                  </div>
                  <p className="text-on-surface-variant font-sans text-xs sm:text-sm leading-relaxed bg-surface-container p-5 rounded-2xl border border-outline-variant/20 shadow-soft-glow">
                    {project.challenge}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <Compass className="w-4 h-4 stroke-[1.5]" />
                    <h5 className="font-medium text-base font-display">The Solution</h5>
                  </div>
                  <p className="text-on-surface-variant font-sans text-xs sm:text-sm leading-relaxed bg-surface-container p-5 rounded-2xl border border-outline-variant/20 shadow-soft-glow">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Business Outcomes */}
              <div className="space-y-4">
                <h5 className="font-medium text-lg font-display text-on-surface">Measurable Achievements &amp; Outcomes</h5>
                <ul className="grid sm:grid-cols-1 gap-3">
                  {project.results.map((result, idx) => (
                    <motion.li
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      key={idx}
                      className="flex items-start gap-3 text-xs sm:text-sm text-on-surface-variant font-sans leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5 stroke-[1.5]" />
                      <span>{result}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Stack tags */}
              <div className="space-y-2 pt-4 border-t border-outline-variant/20">
                <span className="block text-[9px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant">Core Domains &amp; Methodologies</span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-surface-container text-on-surface-variant text-[10px] font-sans font-semibold uppercase tracking-wider rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
