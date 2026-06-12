"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Award, Building2, CheckCircle2, Calendar } from "lucide-react";
import Image from "next/image";

const EASE = [0.22, 1, 0.36, 1] as const;

const floatingStats = [
  { icon: Award,        value: "25+",  label: "Godina iskustva"      },
  { icon: Building2,    value: "120+", label: "Završenih projekata"  },
  { icon: CheckCircle2, value: "98%",  label: "Zadovoljnih klijenata"},
  { icon: Calendar,     value: "1999", label: "Godina osnivanja"     },
];

const words = ["Gradimo", "prostore", "koji", "traju", "generacijama."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY           = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentY       = useTransform(scrollYProgress, [0, 0.55], ["0%", "-12%"]);

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden noise-overlay"
    >
      {/* ── Parallax background ── */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 scale-[1.12] will-change-transform"
      >
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=90"
          alt="Gradnja"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Layered cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
        {/* Warm amber tint on top-right */}
        <div className="absolute inset-0 bg-gradient-to-bl from-amber-950/20 via-transparent to-transparent" />
      </motion.div>

      {/* ── Ambient glow orbs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.18) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ opacity: [0.06, 0.14, 0.06], scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ opacity: [0.08, 0.16, 0.08] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(180,100,20,0.12) 0%, transparent 70%)" }}
        />
      </div>

      {/* ── Top accent line ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/60 to-transparent z-20" />

      {/* ── Main content ── */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-32 pb-24 lg:pt-40 lg:pb-32"
      >
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-end">
          {/* Left column */}
          <div className="max-w-2xl xl:max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="inline-flex items-center gap-2.5 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2 mb-8 backdrop-blur-sm"
            >
              <motion.span
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block"
              />
              <span className="text-amber-300 text-sm font-medium tracking-wider">
                Zagreb · Dalmacija · Istra · Slavonija
              </span>
            </motion.div>

            {/* Headline — word-stagger */}
            <h1 className="font-heading font-black leading-[1.0] tracking-tight text-white mb-6 text-[3rem] sm:text-[4rem] lg:text-[5rem] xl:text-[5.75rem]">
              {["Gradimo", "prostore", "koji traju"].map((line, li) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 32, clipPath: "inset(0 0 100% 0)" }}
                  animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                  transition={{ duration: 0.7, delay: 0.12 + li * 0.14, ease: EASE }}
                  className="block"
                >
                  {li === 1 ? (
                    <span className="text-gold-gradient">{line}</span>
                  ) : li === 2 ? (
                    line
                  ) : (
                    line
                  )}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, y: 32, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                transition={{ duration: 0.7, delay: 0.54, ease: EASE }}
                className="block italic text-amber-400"
              >
                generacijama.
              </motion.span>
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
              className="text-lg text-gray-300/85 leading-relaxed mb-10 max-w-md"
            >
              Od roh-baua i adaptacija do ključa u ruke — izvodimo stambene
              i poslovne projekte diljem Hrvatske. Transparentna ponuda,
              provjereni kooperanti, rokovi koji se poštuju.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75, ease: EASE }}
              className="flex flex-col sm:flex-row gap-3 mb-16"
            >
              <button
                onClick={() => scrollTo("#kontakt")}
                className="btn-shimmer group flex items-center justify-center gap-2.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-black font-bold px-8 py-4 rounded-xl text-base transition-colors duration-200 shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:shadow-[0_0_60px_rgba(245,158,11,0.5)]"
              >
                Zatraži besplatnu ponudu
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button
                onClick={() => scrollTo("#projekti")}
                className="flex items-center justify-center gap-2 border border-white/20 hover:border-amber-500/40 text-white hover:text-amber-50 font-semibold px-8 py-4 rounded-xl text-base transition-all duration-300 backdrop-blur-sm hover:bg-amber-500/5"
              >
                Pogledaj projekte
              </button>
            </motion.div>

            {/* Floating stat cards */}
            <div className="flex flex-wrap gap-3">
              {floatingStats.map(({ icon: Icon, value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.85 + i * 0.1, ease: EASE }}
                  className="flex items-center gap-3 glass-card-strong rounded-2xl px-4 py-3.5 shadow-xl border-l-2 border-l-amber-500/40 hover:border-l-amber-500/70 transition-all duration-300 cursor-default group"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-500/12 border border-amber-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/20 transition-colors">
                    <Icon size={16} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white font-extrabold text-xl leading-none tabular-nums">
                      {value}
                    </div>
                    <div className="text-gray-400 text-[11px] mt-0.5 tracking-wide">{label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right column: vertical label (desktop only) */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: EASE }}
            className="hidden xl:flex flex-col items-center gap-3 self-stretch justify-end pb-4"
          >
            <div
              className="text-[11px] tracking-[0.4em] uppercase text-gray-600 font-semibold"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              Gradex Konstrukcije d.o.o.
            </div>
            <div className="w-px flex-1 max-h-24 bg-gradient-to-t from-amber-500/30 to-transparent" />
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.button
        onClick={() => scrollTo("#usluge")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/35 hover:text-amber-400 transition-colors duration-300 z-20"
      >
        <span className="text-[9px] tracking-[0.35em] uppercase font-semibold">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>

      {/* ── Bottom fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent pointer-events-none" />
    </section>
  );
}
