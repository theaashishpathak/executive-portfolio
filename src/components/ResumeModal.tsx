import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Mail, MapPin, Briefcase, Award, GraduationCap, Compass } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-900/40 backdrop-blur-md transition-opacity"
        />

        {/* Modal content container */}
        <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 15 }}
            className="relative transform overflow-hidden rounded-[1.5rem] bg-surface-bright text-left shadow-soft-glow transition-all w-full max-w-4xl border border-outline-variant/30"
          >
            {/* Header / Actions toolbar */}
            <div className="bg-surface-container px-8 py-4 border-b border-outline-variant/20 flex items-center justify-between print:hidden">
              <span className="text-[10px] font-sans font-semibold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Executive Dossier
              </span>
              <div className="flex items-center gap-4">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-sans font-semibold uppercase tracking-widest text-on-surface hover:text-primary transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4 stroke-[1.5]" />
                  Print Dossier
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full bg-surface-container-high text-on-surface hover:bg-outline-variant/30 transition-all cursor-pointer"
                  aria-label="Close CV"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume Main Sheet */}
            <div className="p-8 sm:p-12 bg-surface-bright max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible print:p-0">
              <div className="space-y-8 max-w-3xl mx-auto">
                {/* Header Profile */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start border-b border-outline-variant/20 pb-8 gap-6">
                  <div>
                    <h1 className="text-4xl font-normal font-display text-on-surface tracking-tight">Eléonore Haut-Rhin</h1>
                    <p className="text-base font-sans font-medium text-primary uppercase tracking-widest mt-1.5">Chief People Officer &amp; Strategic Advisory Partner</p>
                    <p className="text-on-surface-variant font-sans text-sm mt-4 max-w-xl leading-relaxed">
                      Over 12 years of leadership in human capital optimization, cross-border M&amp;A talent integrations, high-potential succession topologies, and organizational alignment for elite corporations.
                    </p>
                  </div>
                  <div className="shrink-0 space-y-2 text-xs text-on-surface-variant md:text-right font-sans">
                    <div className="flex items-center md:justify-end gap-2">
                      <Mail className="w-3.5 h-3.5 text-primary" />
                      <span className="font-medium">eleonore.hautrhin@aura-executive.com</span>
                    </div>
                    <div className="flex items-center md:justify-end gap-2">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      <span>Paris, France &amp; Geneva, CH</span>
                    </div>
                  </div>
                </div>

                {/* Grid experience & skills */}
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Left Column: Side Info */}
                  <div className="md:col-span-1 space-y-8">
                    {/* Mastered Skills List */}
                    <div className="space-y-4">
                      <h3 className="text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                        <Compass className="w-4 h-4 text-primary stroke-[1.5]" />
                        Core Competencies
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-xs font-sans font-medium text-on-surface mb-1">
                            <span>Strategic Org Design</span>
                            <span>98%</span>
                          </div>
                          <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                            <div className="bg-primary h-full w-[98%]" />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-sans font-medium text-on-surface mb-1">
                            <span>M&amp;A Integration</span>
                            <span>95%</span>
                          </div>
                          <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                            <div className="bg-primary h-full w-[95%]" />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-sans font-medium text-on-surface mb-1">
                            <span>Executive Search</span>
                            <span>96%</span>
                          </div>
                          <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                            <div className="bg-primary h-full w-[96%]" />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-sans font-medium text-on-surface mb-1">
                            <span>Succession Planning</span>
                            <span>95%</span>
                          </div>
                          <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                            <div className="bg-primary h-full w-[95%]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Certifications */}
                    <div className="space-y-4">
                      <h3 className="text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                        <Award className="w-4 h-4 text-primary stroke-[1.5]" />
                        Credentials
                      </h3>
                      <ul className="space-y-3 text-xs text-on-surface-variant font-sans">
                        <li className="flex gap-2">
                          <span className="text-primary font-bold">✔</span>
                          <div>
                            <span className="font-semibold text-on-surface block">SHRM-SCP Senior Certified</span>
                            <span className="text-[10px]">Society for HR Management</span>
                          </div>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary font-bold">✔</span>
                          <div>
                            <span className="font-semibold text-on-surface block">Hogan Assessment Certified</span>
                            <span className="text-[10px]">Executive Leadership Profiling</span>
                          </div>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary font-bold">✔</span>
                          <div>
                            <span className="font-semibold text-on-surface block">M&amp;A Integration Specialist</span>
                            <span className="text-[10px]">Aura Corporate Institute</span>
                          </div>
                        </li>
                      </ul>
                    </div>

                    {/* Education */}
                    <div className="space-y-4">
                      <h3 className="text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-primary stroke-[1.5]" />
                        Education
                      </h3>
                      <div className="text-xs font-sans">
                        <span className="font-semibold text-on-surface block">M.S. in Strategic Human Capital</span>
                        <span className="text-on-surface-variant">Paris-Dauphine University</span>
                        <span className="block text-on-surface-variant/70 text-[10px] mt-1">Class of 2012</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Experience Timeline */}
                  <div className="md:col-span-2 space-y-8">
                    <h3 className="text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary stroke-[1.5]" />
                      Executive Leadership History
                    </h3>

                    <div className="space-y-8">
                      {/* Job 1 */}
                      <div className="relative pl-6 border-l border-outline-variant/30">
                        <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary" />
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <h4 className="font-medium font-display text-base text-on-surface">Chief People Officer</h4>
                            <p className="text-xs font-sans text-on-surface-variant">Aura Global Enterprises</p>
                          </div>
                          <span className="text-[9px] font-sans font-semibold uppercase tracking-widest bg-primary text-white px-2.5 py-1 rounded-full shrink-0">
                            2021 — Present
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-2 leading-relaxed font-sans">
                          Formulate and lead global human capital strategy, succession mapping, and operating model redesign for 5,000+ staff.
                        </p>
                        <ul className="mt-3 space-y-2 text-[11px] text-on-surface-variant font-sans">
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 rounded-full bg-primary/60 mr-2 shrink-0 mt-1.5" />
                            <span>Restructured regional business units, unlocking $40M in operational synergies.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 rounded-full bg-primary/60 mr-2 shrink-0 mt-1.5" />
                            <span>Established board-level succession pathways, retaining 98% of target key directors.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 rounded-full bg-primary/60 mr-2 shrink-0 mt-1.5" />
                            <span>Pioneered executive mentoring loops raising operational satisfaction metrics.</span>
                          </li>
                        </ul>
                      </div>

                      {/* Job 2 */}
                      <div className="relative pl-6 border-l border-outline-variant/30">
                        <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-secondary" />
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <h4 className="font-medium font-display text-base text-on-surface">VP of Strategic Talent &amp; Culture</h4>
                            <p className="text-xs font-sans text-on-surface-variant">Vanguard Tech Group</p>
                          </div>
                          <span className="text-[9px] font-sans font-semibold uppercase tracking-widest bg-surface-container-high text-on-surface-variant px-2.5 py-1 rounded-full shrink-0">
                            2017 — 2021
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-2 leading-relaxed font-sans">
                          Directed high-scale global talent acquisitions and workplace compliance frameworks.
                        </p>
                        <ul className="mt-3 space-y-2 text-[11px] text-on-surface-variant font-sans">
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 rounded-full bg-primary/60 mr-2 shrink-0 mt-1.5" />
                            <span>Scaled global talent pool from 600 to 2,200 while capping cost-per-hire.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 rounded-full bg-primary/60 mr-2 shrink-0 mt-1.5" />
                            <span>Overhauled corporate performance evaluation metrics to boost transparency.</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
