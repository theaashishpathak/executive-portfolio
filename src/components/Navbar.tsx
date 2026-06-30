import { useState, useEffect, MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 h-20 flex items-center ${
          isScrolled
            ? 'bg-surface-bright/70 backdrop-blur-2xl border-b border-outline-variant/30 shadow-soft-glow'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 w-full flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl lg:text-2xl font-normal tracking-wide text-on-surface hover:text-primary transition-colors cursor-pointer"
          >
            E. Haut-Rhin <span className="text-xs font-sans text-on-surface-variant/70 uppercase tracking-widest block lg:inline lg:ml-2">Executive Folio</span>
          </a>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative text-on-surface-variant hover:text-primary transition-colors duration-300 font-sans text-xs uppercase tracking-widest py-2 group cursor-pointer"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full group-hover:left-0" />
              </a>
            ))}
          </div>

          {/* Action button */}
          <div className="hidden md:block">
            <button
              onClick={onOpenResume}
              className="bg-primary text-white hover:bg-on-surface hover:text-surface-bright px-6 py-2.5 rounded-full font-sans uppercase tracking-wider text-xs font-semibold hover:shadow-soft-glow transition-all active:scale-95 cursor-pointer"
            >
              Executive Summary
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={onOpenResume}
              className="bg-primary text-white px-4 py-1.5 rounded-full font-sans uppercase tracking-widest font-semibold text-[10px] hover:bg-on-surface transition-all active:scale-95 cursor-pointer"
            >
              CV
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-on-surface hover:text-primary transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-20 left-0 w-full bg-surface-bright border-b border-outline-variant/30 z-30 shadow-soft-glow md:hidden overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-sans text-xs uppercase tracking-widest py-3 border-b border-surface-container"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full bg-primary text-white py-3 rounded-full font-sans uppercase tracking-wider text-xs font-semibold hover:bg-on-surface transition-all active:scale-95"
                >
                  Download Executive Summary
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
