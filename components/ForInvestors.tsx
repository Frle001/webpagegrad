"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BarChart3, FileText, Users, ShieldCheck, ArrowRight, TrendingUp } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const benefits = [
  {
    icon: FileText,
    title: "Transparentno izvještavanje",
    text: "Tjedni izvještaji s fotodokumentacijom. Uvijek znate gdje stoji vaš projekt, što je utrošeno i što slijedi.",
  },
  {
    icon: BarChart3,
    title: "Fiksna cijena, bez iznenađenja",
    text: "Detaljna specifikacija s fiksnom cijenom. Eventualne izmjene dogovaraju se pisanim aneksom — bez jednostranih promjena.",
  },
  {
    icon: Users,
    title: "Provjereni kooperanti",
    text: "Radimo isključivo s certificiranim kooperantima koje poznajemo dugogodišnjom suradnjom. Koordiniramo ih u vaše ime.",
  },
  {
    icon: ShieldCheck,
    title: "Uredna dokumentacija",
    text: "Izvedbeni projekt, građevinski dnevnik, atesti materijala i jamstveni list — sve uredno za tehničku primopredaju i upis u katastar.",
  },
];

const highlights = [
  { value: "120+", label: "Dovršenih projekata" },
  { value: "25+", label: "Godina iskustva" },
  { value: "100%", label: "Uredno dokumentiranih primopredaja" },
];

export default function ForInvestors() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="investitori" className="section-padding bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 65%)" }}
        />
        <div className="absolute bottom-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-amber-500/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-3xl mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-5">
            <TrendingUp size={11} className="text-amber-400" />
            <span className="text-amber-400 text-[10px] font-bold tracking-[0.3em] uppercase">Za investitore</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-white mb-5 leading-tight">
            Pouzdani partner za{" "}
            <span className="text-gold-gradient">razvoj nekretnina</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Ako gradite za prodaju ili iznajmljivanje, trebate izvođača koji drži rokove,
            uredno dokumentira sve faze i ne ostavlja probleme za naknadnu reklamaciju.
            Upravo to je ono što Gradex Konstrukcije jamče od prvog dana suradnje.
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Benefits grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.09, ease: EASE }}
                className="p-5 rounded-2xl bg-zinc-900/40 border border-white/6 hover:border-amber-500/18 hover:bg-zinc-900/60 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4 group-hover:bg-amber-500/18 transition-colors">
                  <Icon size={17} className="text-amber-400" />
                </div>
                <h4 className="text-white font-bold text-sm mb-2">{title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>

          {/* Right: Highlight panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          >
            <div className="glass-card-strong rounded-2xl p-8 mb-5 gold-glow">
              <div className="text-gray-500 text-[10px] font-bold tracking-[0.3em] uppercase mb-6">
                Naši rezultati
              </div>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {highlights.map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <div className="font-heading text-3xl font-black text-amber-400 leading-none mb-2">
                      {value}
                    </div>
                    <div className="text-gray-500 text-[11px] leading-snug">{label}</div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/6 pt-6">
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  Aktivni na području{" "}
                  <strong className="text-white/70">Zagreba i okolice</strong>,{" "}
                  <strong className="text-white/70">Dalmacije</strong>,{" "}
                  <strong className="text-white/70">Istre</strong> i{" "}
                  <strong className="text-white/70">Slavonije</strong>.
                  Veće projekte izvodimo na cijelom teritoriju Hrvatske.
                </p>
                <button
                  onClick={() =>
                    document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="btn-shimmer group w-full flex items-center justify-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold px-7 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 hover:-translate-y-0.5"
                >
                  Zatražite projektni razgovor
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-zinc-900/30 border border-white/5">
              <ShieldCheck size={18} className="text-amber-500/60 flex-shrink-0 mt-0.5" />
              <p className="text-gray-500 text-xs leading-relaxed">
                Sve ugovore sklapamo pisanim putem s točno definiranim opsegom radova,
                rokovima i cijenom. Garancija na izvedene radove prema uvjetima ugovora.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
