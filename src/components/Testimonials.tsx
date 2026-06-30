import { Star } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface-bright overflow-hidden border-t border-outline-variant/20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <h2 className="font-display text-4xl lg:text-5xl font-normal tracking-tight text-on-surface">Executive Endorsements</h2>
          <p className="text-on-surface-variant font-sans text-sm uppercase tracking-widest">A testament to collaboration, alignment, and strategic impact</p>
        </div>

        {/* Testimonials horizontal or grid layout */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="p-8 bg-surface-container rounded-[1.5rem] shadow-soft-glow border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
            >
              <div>
                {/* Star rating */}
                <div className="flex gap-1 text-primary mb-6">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary stroke-none opacity-80" />
                  ))}
                </div>

                {/* Quote content */}
                <p className="text-base sm:text-lg italic font-sans text-on-surface-variant leading-relaxed mb-8">
                  "{test.content}"
                </p>
              </div>

              {/* Author Info block */}
              <div className="flex items-center gap-4 border-t border-outline-variant/20 pt-6">
                <div className="w-11 h-11 rounded-full overflow-hidden border border-outline-variant/30 shrink-0 select-none bg-surface-container-high">
                  <img
                    className="w-full h-full object-cover"
                    src={test.image}
                    alt={test.author}
                  />
                </div>
                <div className="text-left">
                  <p className="font-medium font-display text-on-surface text-base">
                    {test.author}
                  </p>
                  <p className="text-xs text-on-surface-variant font-sans">
                    {test.position}, {test.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
