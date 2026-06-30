export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-bright w-full py-16 border-t border-outline-variant/20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-2xl font-normal tracking-tight text-on-surface hover:text-primary transition-colors cursor-pointer"
          >
            Aura.
          </a>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-on-surface-variant hover:text-primary transition-colors duration-200 text-xs font-sans font-semibold uppercase tracking-widest"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-on-surface-variant hover:text-primary transition-colors duration-200 text-xs font-sans font-semibold uppercase tracking-widest"
            >
              Terms of Engagement
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-primary transition-colors duration-200 text-xs font-sans font-semibold uppercase tracking-widest"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* copyright */}
        <div className="mt-12 pt-8 border-t border-outline-variant/20 text-center text-on-surface-variant text-xs font-sans">
          <p>&copy; {currentYear} Aura Executive Folio. All rights reserved. Meticulously designed for Eléonore Haut-Rhin.</p>
        </div>
      </div>
    </footer>
  );
}
