import { ArrowRight } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section id="projects" className="py-24 bg-surface-dim overflow-hidden border-t border-outline-variant/20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Title */}
        <div className="space-y-3 mb-16 text-center md:text-left">
          <h2 className="font-display text-4xl lg:text-5xl font-normal tracking-tight text-on-surface">Strategic Case Studies</h2>
          <p className="text-on-surface-variant font-sans text-sm uppercase tracking-widest">High-impact human capital transformations and operational alignment records</p>
        </div>

        {/* Project Card Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-surface-bright rounded-[1.5rem] overflow-hidden shadow-soft-glow hover:shadow-md transition-all duration-500 border border-outline-variant/30 flex flex-col h-full"
            >
              {/* Card Image Cover */}
              <div className="aspect-[16/10] overflow-hidden relative border-b border-outline-variant/20">
                <img
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 select-none"
                  src={project.image}
                  alt={project.name}
                />
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Card Main Body */}
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    <span className="px-2.5 py-1.5 bg-primary text-white rounded-full text-[9px] font-sans font-semibold uppercase tracking-widest">
                      {project.category}
                    </span>
                    {project.tags.slice(0, 1).map((tag) => (
                      <span key={tag} className="px-2.5 py-1.5 bg-surface-container-high text-on-surface-variant rounded-full text-[9px] font-sans font-semibold uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h4 className="font-display text-2xl font-normal text-on-surface mb-3 tracking-tight group-hover:text-primary transition-colors duration-300">
                    {project.name}
                  </h4>
                  
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-8 font-sans line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Explore Case Study CTA */}
                <button
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-2 font-sans font-semibold uppercase tracking-widest text-xs text-primary hover:gap-3 transition-all duration-300 self-start cursor-pointer group-hover:text-primary-container"
                >
                  Explore Case Study
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
