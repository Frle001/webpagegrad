"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Početna", href: "#hero" },
  { label: "Usluge", href: "#usluge" },
  { label: "Za klijente", href: "#privatni-klijenti" },
  { label: "Investitori", href: "#investitori" },
  { label: "Projekti", href: "#projekti" },
  { label: "O nama", href: "#o-nama" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-zinc-950/95 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => scrollTo("#hero")}
              className="flex items-center gap-3 group"
            >
              <div className="relative w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-all">
                <span className="text-black font-black text-xl leading-none">G</span>
              </div>
              <div className="text-left leading-none">
                <div className="text-white font-extrabold text-lg tracking-widest">
                  GRADEX
                </div>
                <div className="text-amber-400 text-[10px] tracking-[0.35em] font-semibold uppercase">
                  Konstrukcije
                </div>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="relative text-gray-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/5 transition-all duration-200 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-4 right-4 h-px bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </button>
              ))}
            </div>

            {/* Right: phone + CTA + hamburger */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+38512345678"
                className="hidden xl:flex items-center gap-2 text-gray-400 hover:text-amber-400 text-sm transition-colors duration-200"
              >
                <Phone size={14} />
                <span>+385 1 234 5678</span>
              </a>

              <button
                onClick={() => scrollTo("#kontakt")}
                className="btn-shimmer hidden lg:flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold px-5 py-2.5 rounded-xl transition-colors duration-200 shadow-[0_0_24px_rgba(245,158,11,0.25)] hover:shadow-[0_0_36px_rgba(245,158,11,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                Zatraži ponudu
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X size={20} />
                    </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu size={20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed top-20 left-0 right-0 z-40 bg-zinc-950/98 backdrop-blur-2xl border-b border-white/10 lg:hidden overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-gray-200 hover:text-amber-400 font-medium py-3.5 px-4 rounded-xl hover:bg-white/5 transition-all duration-200 flex items-center justify-between group"
                >
                  <span>{link.label}</span>
                  <span className="text-amber-500/0 group-hover:text-amber-500/100 transition-all">→</span>
                </motion.button>
              ))}
              <div className="pt-2 pb-1 border-t border-white/10 mt-2 flex flex-col gap-3">
                <a href="tel:+38512345678" className="flex items-center gap-2 text-gray-400 px-4 py-2 text-sm">
                  <Phone size={14} className="text-amber-500" />
                  +385 1 234 5678
                </a>
                <button
                  onClick={() => scrollTo("#kontakt")}
                  className="bg-amber-500 hover:bg-amber-400 text-black font-bold py-3.5 rounded-xl transition-colors text-sm"
                >
                  Zatraži ponudu
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
