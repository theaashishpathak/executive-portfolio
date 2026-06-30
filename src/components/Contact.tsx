import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Simple verification
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    if (!formData.email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    // Simulate reliable API post
    setTimeout(() => {
      setStatus('success');
      // Reset form on success
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-surface-bright overflow-hidden border-t border-outline-variant/20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Context Details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <h2 className="font-display text-4xl sm:text-5xl font-normal text-on-surface tracking-tight leading-tight">
                Initiate an advisory <br className="hidden sm:inline" /> conversation.
              </h2>
              <p className="font-sans text-on-surface-variant text-base leading-relaxed max-w-sm">
                I am currently open to C-suite human capital roles, board advisory positions, or high-impact organizational consultancies.
              </p>
            </div>

            {/* Structured Contact Details */}
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-surface-container rounded-full border border-outline-variant/30 flex items-center justify-center text-primary shrink-0 shadow-soft-glow">
                  <Mail className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <p className="text-on-surface-variant text-[10px] font-sans font-semibold uppercase tracking-widest">Email Partner</p>
                  <p className="font-medium font-sans text-base sm:text-lg text-on-surface">eleonore.hautrhin@aura-executive.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-surface-container rounded-full border border-outline-variant/30 flex items-center justify-center text-primary shrink-0 shadow-soft-glow">
                  <MapPin className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <p className="text-on-surface-variant text-[10px] font-sans font-semibold uppercase tracking-widest">HQ Office Locations</p>
                  <p className="font-medium font-sans text-base sm:text-lg text-on-surface">Paris, FR &amp; Geneva, CH</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-7 bg-surface-container p-8 sm:p-10 rounded-[1.5rem] border border-outline-variant/30 shadow-soft-glow relative">
            
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4 font-sans"
                >
                  <div className="w-16 h-16 bg-surface-container-high text-primary rounded-full flex items-center justify-center mx-auto mb-6 border border-outline-variant/20">
                    <CheckCircle2 className="w-7 h-7 stroke-[1.5]" />
                  </div>
                  <h3 className="font-display text-2xl font-normal text-on-surface">Message Transmitted</h3>
                  <p className="text-on-surface-variant max-w-md mx-auto text-sm leading-relaxed">
                    Thank you. Eléonore has received your inquiry and will review your strategic alignment requirements within 24 business hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-xs font-sans font-semibold uppercase tracking-widest text-primary hover:text-on-surface cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  className="space-y-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {status === 'error' && (
                    <div className="p-4 bg-error-container text-error rounded-xl flex items-center gap-3 text-xs font-sans font-medium border border-error/20">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Name and Email side-by-side on large screens */}
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-[10px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant">Your Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-transparent border-b border-tertiary/30 focus:border-tertiary py-3 px-1 focus:outline-none focus:border-b-2 transition-all text-sm text-on-surface placeholder:text-on-surface-variant/40"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-[10px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant">Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full bg-transparent border-b border-tertiary/30 focus:border-tertiary py-3 px-1 focus:outline-none focus:border-b-2 transition-all text-sm text-on-surface placeholder:text-on-surface-variant/40"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="subject" className="text-[10px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant">Subject</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Executive Consultation Inquiry"
                      className="w-full bg-transparent border-b border-tertiary/30 focus:border-tertiary py-3 px-1 focus:outline-none focus:border-b-2 transition-all text-sm text-on-surface placeholder:text-on-surface-variant/40"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="message" className="text-[10px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Describe your organizational topology requirements..."
                      className="w-full bg-transparent border-b border-tertiary/30 focus:border-tertiary py-3 px-1 focus:outline-none focus:border-b-2 transition-all text-sm text-on-surface placeholder:text-on-surface-variant/40 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-primary text-white py-4 rounded-full font-sans font-semibold uppercase tracking-widest text-xs hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {status === 'submitting' ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
                        Transmitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Send Strategic Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
}
