import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, User, MessageSquare, Sparkles, ArrowUpRight, Clock, Globe, Check, Copy } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('suleshcreates@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitState('idle');
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const subject = (formData.get('subject') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

    if (!serviceId || !templateId || !publicKey) {
      setSubmitState('error');
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          subject,
          message,
          sent_at: new Date().toISOString(),
        },
        { publicKey }
      );
      form.reset();
      setSubmitState('success');
    } catch {
      setSubmitState('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Stagger children animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    }
  };

  return (
    <section id="contact" ref={containerRef} className="relative py-32 bg-[#0a0a0a] overflow-hidden">

      {/* === DECORATIVE BACKGROUND LAYERS === */}

      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")`,
          backgroundSize: '150px',
        }}
      />

      {/* === CONTENT === */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111] border border-white/5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-gray-400 font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Initiate Connection
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            LET'S <span className="italic font-serif text-orange-400">Collaborate</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-gray-500 text-sm mt-4 max-w-md mx-auto"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Synthesis of logic and aesthetic
          </motion.p>
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >

          {/* ====== LEFT COLUMN: Info Cards ====== */}
          <motion.div className="lg:col-span-5 space-y-6" variants={itemVariants}>

            {/* Quote Card - Glassmorphism */}
            <motion.div
              className="relative p-8 rounded-2xl bg-[#050505] border border-white/[0.05] group hover:border-white/10 transition-all duration-300"
            >
              {/* Decorative quote mark */}
              <div
                className="text-6xl font-serif leading-none mb-4 text-orange-400/50 select-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                "
              </div>
              <p
                className="text-gray-300 text-lg leading-relaxed italic mb-6 relative z-10"
                style={{ fontFamily: "'Noto Serif', serif" }}
              >
                Every line of code is a brushstroke on the canvas of the digital ethereal.
              </p>
              <p
                className="text-gray-500 text-sm leading-relaxed relative z-10"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                I specialize in building digital architectures that harmonize technical stability with fluid,
                atmospheric interfaces. If you have a vision that requires precision and soul, let's materialize it together.
              </p>
            </motion.div>

            {/* Info Chips Row */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                className="p-5 rounded-2xl bg-[#050505] border border-white/[0.05] group hover:border-white/10 transition-all"
                variants={itemVariants}
              >
                <Clock className="w-5 h-5 text-gray-500 mb-3" />
                <p className="text-[10px] uppercase tracking-[0.15em] text-gray-600 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Response Time
                </p>
                <p className="text-white font-semibold text-sm" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  Under 24 Hours
                </p>
              </motion.div>

              <motion.div
                className="p-5 rounded-2xl bg-[#050505] border border-white/[0.05] group hover:border-white/10 transition-all"
                variants={itemVariants}
              >
                <Globe className="w-5 h-5 text-gray-500 mb-3" />
                <p className="text-[10px] uppercase tracking-[0.15em] text-gray-600 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Timezone
                </p>
                <p className="text-white font-semibold text-sm" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  GMT +5:30
                </p>
              </motion.div>
            </div>

            {/* Email Card */}
            <motion.a
              href="mailto:suleshcreates@gmail.com"
              className="flex items-center gap-5 p-5 rounded-2xl group cursor-pointer relative overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(61,73,76,0.15)',
              }}
              variants={itemVariants}
              whileHover={{
                borderColor: 'rgba(76,215,246,0.25)',
                background: 'rgba(255,255,255,0.05)',
              }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 relative"
                style={{
                  background: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(139,92,246,0.15))',
                }}
              >
                <Mail className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.15em] text-gray-600 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Direct Line
                </p>
                <p className="text-white text-sm font-medium truncate" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  suleshcreates@gmail.com
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 ml-auto" />
            </motion.a>

            {/* Click to Copy Email - separate action */}
            <motion.div
              className="flex items-center gap-3 p-4 rounded-2xl cursor-pointer group"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(61,73,76,0.12)',
              }}
              variants={itemVariants}
              onClick={handleCopyEmail}
              whileHover={{ borderColor: 'rgba(16,185,129,0.25)' }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(16,185,129,0.1)' }}>
                <AnimatePresence mode="wait">
                  {emailCopied ? (
                    <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Check className="w-4 h-4 text-emerald-400" />
                    </motion.div>
                  ) : (
                    <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Copy className="w-4 h-4 text-emerald-400" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait">
                {emailCopied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="text-xs text-emerald-400 font-medium"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    ✓ Copied to clipboard!
                  </motion.span>
                ) : (
                  <motion.span
                    key="tap"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Click to copy email
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Social Links */}
            <motion.div className="flex gap-3" variants={itemVariants}>
              {[
                { name: 'LinkedIn', href: 'https://www.linkedin.com/in/suleshcreates' },
                { name: 'GitHub', href: 'https://github.com/suleshcreates' },
                { name: 'Instagram', href: 'https://www.instagram.com/sulesh_25_11?utm_source=qr' },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.1em] text-gray-400 hover:text-orange-400 hover:border-orange-400/50 transition-all duration-300"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: '#050505',
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* ====== RIGHT COLUMN: Contact Form ====== */}
          <motion.div 
            className="lg:col-span-7 relative p-8 md:p-10 rounded-2xl bg-[#050505] border border-white/[0.05]" 
            variants={itemVariants}
          >
              {/* Form Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  Start a Conversation
                </h3>
                <p className="text-gray-600 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Fill in the details below and I'll get back to you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name Field */}
                  <div className="relative group">
                    <label
                      className="block text-[10px] uppercase tracking-[0.15em] text-gray-600 mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'name' ? 'text-white' : 'text-gray-600'}`} />
                      <input
                        type="text"
                        name="name"
                        placeholder="Sulesh Waghmare"
                        required
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-white text-sm placeholder:text-gray-700 outline-none transition-all duration-300 bg-[#0a0a0a] border ${focusedField === 'name' ? 'border-white/30' : 'border-white/[0.05]'}`}
                        style={{ fontFamily: "'Manrope', sans-serif" }}
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="relative group">
                    <label
                      className="block text-[10px] uppercase tracking-[0.15em] text-gray-600 mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'email' ? 'text-white' : 'text-gray-600'}`} />
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        required
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-white text-sm placeholder:text-gray-700 outline-none transition-all duration-300 bg-[#0a0a0a] border ${focusedField === 'email' ? 'border-white/30' : 'border-white/[0.05]'}`}
                        style={{ fontFamily: "'Manrope', sans-serif" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Subject Field */}
                <div className="relative group">
                  <label
                    className="block text-[10px] uppercase tracking-[0.15em] text-gray-600 mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Subject
                  </label>
                  <div className="relative">
                    <Sparkles className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'subject' ? 'text-white' : 'text-gray-600'}`} />
                    <input
                      type="text"
                      name="subject"
                      placeholder="Project collaboration, freelance inquiry..."
                      required
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-white text-sm placeholder:text-gray-700 outline-none transition-all duration-300 bg-[#0a0a0a] border ${focusedField === 'subject' ? 'border-white/30' : 'border-white/[0.05]'}`}
                      style={{ fontFamily: "'Manrope', sans-serif" }}
                    />
                  </div>
                </div>

                {/* Message Field */}
                <div className="relative group">
                  <label
                    className="block text-[10px] uppercase tracking-[0.15em] text-gray-600 mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare className={`absolute left-4 top-4 w-4 h-4 transition-colors duration-300 ${focusedField === 'message' ? 'text-white' : 'text-gray-600'}`} />
                    <textarea
                      name="message"
                      placeholder="Tell me about your vision..."
                      rows={5}
                      required
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-white text-sm placeholder:text-gray-700 outline-none transition-all duration-300 resize-none bg-[#0a0a0a] border ${focusedField === 'message' ? 'border-white/30' : 'border-white/[0.05]'}`}
                      style={{ fontFamily: "'Manrope', sans-serif" }}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl font-bold text-sm uppercase tracking-[0.15em] flex items-center justify-center gap-3 group cursor-pointer mt-2 bg-white text-black hover:bg-gray-200 transition-colors"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span className="relative z-10">
                    {isSubmitting ? 'Sending...' : submitState === 'success' ? 'Message Sent' : submitState === 'error' ? 'Try Again' : 'Transmit Message'}
                  </span>
                  <Send className="w-4 h-4 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </motion.button>

                {submitState === 'success' && (
                  <p className="text-xs text-emerald-400 text-center" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Thanks! Your message was sent successfully.
                  </p>
                )}

                {submitState === 'error' && (
                  <p className="text-xs text-red-400 text-center" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Message could not be sent. Check your EmailJS environment variables and try again.
                  </p>
                )}
              </form>
            </motion.div>
          </motion.div>
        {/* Bottom decorative line */}
        <motion.div
          className="mt-20 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-gray-800" />
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-700" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Engineered with precision & atmospheric soul
          </p>
          <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-gray-800" />
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
