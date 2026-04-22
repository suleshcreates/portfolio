import { useState, useEffect, useRef } from 'react';
import { Menu, X, Moon, ChevronDown, ChevronUp, Github, Linkedin, Instagram, Mail, Link2, ArrowRight, Send, Copy, Check, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const socialLinks = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/suleshcreates', color: 'hover:text-white' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/suleshcreates', color: 'hover:text-blue-400' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/sulesh_25_11?utm_source=qr', color: 'hover:text-pink-400' },
  { icon: Mail, label: 'Email', href: 'mailto:suleshcreates@gmail.com', color: 'hover:text-cyan-400' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [moreOpen, setMoreOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Work' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (sectionId: string) => {
    // If not on the home page, navigate home first
    if (location.pathname !== '/') {
      navigate('/');
      // Need a slight delay to allow the page to render before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setActiveSection(sectionId);
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(sectionId);
      }
    }
    setIsOpen(false);
    setConnectOpen(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('suleshcreates@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  // Close More dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Close connect modal on escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConnectOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  // Lock body scroll when connect modal is open
  useEffect(() => {
    if (connectOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [connectOpen]);

  // Auto-detect active section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 300) setActiveSection('home');
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Floating Capsule Navbar */}
      <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 hidden md:flex items-center gap-2 p-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/5 shadow-2xl">

        {/* Navigation Links */}
        <div className="flex items-center">
          {navItems.map((item) => (
            item.id === 'about' ? (
              <Link
                key={item.id}
                to="/about"
                className={`
                  relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1 cursor-pointer
                  ${location.pathname === '/about'
                    ? 'bg-white text-black shadow-lg shadow-white/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`
                  relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1 cursor-pointer
                  ${activeSection === item.id && location.pathname === '/'
                    ? 'bg-white text-black shadow-lg shadow-white/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                {item.label}
              </button>
            )
          ))}

          {/* More Button with Dropdown */}
          <div ref={moreRef} className="relative">
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className={`
                relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1 cursor-pointer
                ${moreOpen
                  ? 'bg-white/10 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }
              `}
            >
              More
              <motion.div animate={{ rotate: moreOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="w-3 h-3 mt-0.5 opacity-60" />
              </motion.div>
            </button>

            {/* More Dropdown */}
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute top-full right-0 mt-3 w-64 rounded-2xl overflow-hidden"
                  style={{
                    background: 'rgba(15,15,15,0.95)',
                    backdropFilter: 'blur(24px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 20px 60px -10px rgba(0,0,0,0.8)',
                  }}
                >
                  {/* Header */}
                  <div className="px-4 pt-4 pb-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/[0.08]">
                        <Link2 className="w-4 h-4 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold" style={{ fontFamily: "'Manrope', sans-serif" }}>Links</p>
                        <p className="text-gray-600 text-[10px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>All my links are here</p>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="p-2">
                    {socialLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMoreOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 ${link.color} transition-all duration-200 group hover:bg-white/[0.04]`}
                      >
                        <link.icon className="w-4 h-4" />
                        <span className="text-sm font-medium" style={{ fontFamily: "'Manrope', sans-serif" }}>{link.label}</span>
                        <ArrowRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-60 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                      </a>
                    ))}
                  </div>

                  {/* Extra Links */}
                  <div className="px-2 pb-2 pt-1 border-t border-white/[0.04]">
                    <Link
                      to="/freelance"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:text-white transition-all w-full hover:bg-white/[0.04] cursor-pointer"
                    >
                      <span className="text-xs">💼</span>
                      <span className="text-sm font-medium" style={{ fontFamily: "'Manrope', sans-serif" }}>Work That Delivered Results</span>
                    </Link>
                    <Link
                      to="/about"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:text-white transition-all w-full hover:bg-white/[0.04] cursor-pointer"
                    >
                      <span className="text-xs">📄</span>
                      <span className="text-sm font-medium" style={{ fontFamily: "'Manrope', sans-serif" }}>About Me</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="w-[1px] h-6 bg-white/10 mx-2" />

        {/* Connect Button */}
        <div className="flex items-center pr-2">
          <button
            onClick={() => setConnectOpen(true)}
            className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-semibold transition-all hover:shadow-lg hover:shadow-white/20 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Connect
          </button>
        </div>
      </div>

      {/* ========== CONNECT MODAL ========== */}
      <AnimatePresence>
        {connectOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConnectOpen(false)}
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="fixed inset-0 z-[70] flex items-center justify-center px-4"
            >
              <div
                className="w-full max-w-lg rounded-3xl overflow-hidden relative"
                style={{
                  background: 'rgba(12,12,12,0.97)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 40px 100px -20px rgba(0,0,0,0.9)',
                }}
              >
                {/* Modal Header */}
                <div className="px-6 pt-6 pb-4 flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Manrope', sans-serif" }}>
                      Reach out
                    </h2>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-gray-600 mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      Let's build something together
                    </p>
                  </div>
                  <button
                    onClick={() => setConnectOpen(false)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full text-gray-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                    style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span className="text-xs font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Menu</span>
                  </button>
                </div>

                {/* Chat Conversation Card */}
                <div className="px-6 pb-4">
                  <div
                    className="rounded-2xl p-5 relative overflow-hidden"
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(61,73,76,0.12)',
                    }}
                  >
                    {/* Chat Bubbles */}
                    <div className="space-y-3 mb-5">
                      {/* Visitor message */}
                      <div className="flex items-start gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-500/30 flex items-center justify-center shrink-0 text-[8px] text-cyan-300 font-bold border border-cyan-500/20">
                          You
                        </div>
                        <div className="px-3 py-2 rounded-2xl rounded-tl-md bg-white/[0.06] text-sm text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
                          Hey, I have a project idea!
                        </div>
                      </div>

                      {/* Developer reply */}
                      <div className="flex items-start gap-2 justify-end">
                        <div className="px-3 py-2 rounded-2xl rounded-tr-md bg-white/[0.1] text-sm text-white" style={{ fontFamily: "'Manrope', sans-serif" }}>
                          Sounds great, tell me more...
                        </div>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/30 flex items-center justify-center shrink-0 text-[8px] text-white font-bold border border-purple-500/20">
                          SW
                        </div>
                      </div>
                    </div>

                    {/* CTA Row */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white text-sm font-semibold" style={{ fontFamily: "'Manrope', sans-serif" }}>
                          Project, role, or just a hey
                        </p>
                        <p className="text-gray-600 text-[11px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          Start a conversation
                        </p>
                      </div>
                      <button
                        onClick={() => { setConnectOpen(false); scrollToSection('contact'); }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-xs font-medium hover:bg-white/10 transition-all cursor-pointer"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                        }}
                      >
                        Send message <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action Cards: Email */}
                <div className="px-6 pb-4">
                  {/* Email Me */}
                  <button
                    onClick={handleCopyEmail}
                    className="rounded-2xl p-5 text-center group cursor-pointer transition-all hover:border-white/10"
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(61,73,76,0.1)',
                    }}
                  >
                    <div className="flex items-center justify-center mb-3">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center border border-white/[0.08]">
                        <AnimatePresence mode="wait">
                          {emailCopied ? (
                            <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                              <Check className="w-5 h-5 text-emerald-400" />
                            </motion.div>
                          ) : (
                            <motion.div key="mail" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                              <Mail className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                    <AnimatePresence mode="wait">
                      {emailCopied ? (
                        <motion.div key="copied" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                          <p className="text-emerald-400 text-sm font-semibold mb-1" style={{ fontFamily: "'Manrope', sans-serif" }}>Copied!</p>
                          <p className="text-emerald-400/60 text-[10px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>✓ Email copied</p>
                        </motion.div>
                      ) : (
                        <motion.div key="email" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                          <p className="text-white text-sm font-semibold mb-1" style={{ fontFamily: "'Manrope', sans-serif" }}>Email me</p>
                          <p className="text-gray-600 text-[10px] truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>suleshcreates@gmail.com</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Bottom Social Row */}
                <div className="px-6 pb-6">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/suleshcreates' },
                      { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/sulesh_25_11?utm_source=qr' },
                      { icon: Github, label: 'GitHub', href: 'https://github.com/suleshcreates' },
                    ].map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 rounded-xl text-gray-500 hover:text-white transition-all hover:bg-white/[0.04]"
                        style={{ border: '1px solid rgba(61,73,76,0.1)' }}
                      >
                        <social.icon className="w-4 h-4" />
                        <span className="text-xs font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Navbar (Hamburger) */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 p-4 flex justify-between items-center">
        <span className="text-xl font-bold text-white">Sulesh</span>
        <button onClick={() => setIsOpen(!isOpen)} className="text-white cursor-pointer">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-20 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item) => (
                item.id === 'about' ? (
                  <Link
                    key={item.id}
                    to="/about"
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-medium text-white/70 hover:text-white text-left cursor-pointer"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-2xl font-medium text-white/70 hover:text-white text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                )
              ))}
              <div className="h-[1px] bg-white/10 w-full" />
              
              <Link
                to="/freelance"
                onClick={() => setIsOpen(false)}
                className="text-xl font-medium text-white/70 hover:text-white text-left cursor-pointer"
              >
                Work That Delivered Results
              </Link>

              {/* Mobile Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                  >
                    <link.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>

              <button
                onClick={() => { setIsOpen(false); setConnectOpen(true); }}
                className="text-xl font-medium text-white text-left cursor-pointer"
              >
                Connect
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;