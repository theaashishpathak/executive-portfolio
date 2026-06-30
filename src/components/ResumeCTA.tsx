import { Download } from 'lucide-react';

interface ResumeCTAProps {
  onOpenResume: () => void;
}

export default function ResumeCTA({ onOpenResume }: ResumeCTAProps) {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative border-t border-outline-variant/20">
      {/* Decorative subtle background mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.15))]" />
      
      <div className="max-w-[1200px] mx-auto px-6 text-center relative z-10 space-y-8">
        <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight leading-tight">
          Ready to align your global organization?
        </h2>
        
        <p className="font-sans text-base sm:text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
          Download my complete executive summary dossier to explore leadership framework details, succession methodologies, and Advisory board alignment maps.
        </p>

        <div className="flex flex-wrap justify-center pt-2">
          <button
            onClick={onOpenResume}
            className="bg-white text-primary hover:bg-surface-bright px-8 py-4.5 rounded-full font-sans font-semibold uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer text-xs"
          >
            <Download className="w-4 h-4 stroke-[2]" />
            Download Executive Dossier
          </button>
        </div>
      </div>
    </section>
  );
}
