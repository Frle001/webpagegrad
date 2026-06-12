"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Check } from "lucide-react";
import Image from "next/image";

const EASE = [0.22, 1, 0.36, 1] as const;

const benefits = [
  "Besplatna okvirna procjena bez obveza",
  "Transparentna ponuda — bez skrivenih stavki",
  "Provjereni kooperanti i certificirani materijali",
  "Rokovi zaštićeni ugovorom",
  "Garancija na sve izvedene radove",
];

export default function CTASection() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative overflow-hidden">
      {/* ── Background ── */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1590725140246-20acddc1ec6d?w=1920&q=80"
          alt="Gradilište"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-zinc-950/90" />
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950/35 via-zinc-950/50 to-zinc-950/80" />
      </div>

      {/* ── Ambient orbs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ opacity: [0.15, 0.28, 0.15], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-20 -left-20 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.18) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ opacity: [0.08, 0.18, 0.08] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -top-10 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)" }}
        />
      </div>

      {/* ── Top accent ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <div className="relative z-10 py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* ── Left: Headline ── */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-amber-500/12 border border-amber-500/25 rounded-full px-5 py-2 mb-7">
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block"
                />
                <span className="text-amber-300 text-sm font-medium tracking-wider">
                  Okvirna procjena — besplatno, bez obveza
                </span>
              </div>

              <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-black text-white leading-[1.0] mb-6">
                Planirate{" "}
                <span className="text-gold-gradient">gradnju</span>
                <br />
                ili{" "}
                <span className="italic">adaptaciju?</span>
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-lg">
                Pošaljite nam osnovne informacije o projektu i javit ćemo vam
                se s okvirnom procjenom.{" "}
                <strong className="text-amber-400 font-semibold">Besplatno</strong>{" "}
                — bez obaveza, bez skrivenih naknada.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button
                  onClick={() => scrollTo("#kontakt")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-shimmer group flex items-center justify-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-black font-black px-9 py-4 rounded-xl text-base transition-colors duration-200 shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:shadow-[0_0_60px_rgba(245,158,11,0.45)]"
                >
                  Dogovorite konzultacije
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>

                <a
                  href="tel:+38512345678"
                  className="flex items-center justify-center gap-2.5 text-white border border-white/20 hover:border-amber-500/40 hover:bg-amber-500/5 font-semibold px-7 py-4 rounded-xl text-base transition-all duration-300 backdrop-blur-sm"
                >
                  <Phone size={17} className="text-amber-400" />
                  +385 1 234 5678
                </a>
              </div>
            </motion.div>

            {/* ── Right: Benefits + big stat ── */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className="lg:pl-8"
            >
              {/* Decorative stat */}
              <div className="mb-10 pb-8 border-b border-white/8">
                <div className="font-heading text-[5rem] sm:text-[6rem] lg:text-[7rem] font-black text-gold-gradient leading-none">
                  120+
                </div>
                <div className="text-gray-400 text-base mt-1 font-medium">
                  uspješno završenih projekata
                </div>
              </div>

              {/* Benefits list */}
              <div className="flex flex-col gap-3">
                {benefits.map((b, i) => (
                  <motion.div
                    key={b}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.07, ease: EASE }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-6 h-6 rounded-full bg-amber-500/12 border border-amber-500/25 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/20 transition-colors">
                      <Check size={12} className="text-amber-400" />
                    </div>
                    <span className="text-gray-300 text-sm font-medium">{b}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* ── Bottom accent ── */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
    </section>
  );
}
