"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;
import {
  MessageCircle,
  ClipboardList,
  Compass,
  HardHat,
  CheckSquare,
  KeyRound,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Konzultacije",
    description:
      "Bezobvezno savjetovanje s našim stručnjacima. Razgovaramo o vašim idejama, potrebama i mogućnostima. Posjećujemo lokaciju i procjenjujemo situaciju.",
    duration: "1–2 dana",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Procjena i ponuda",
    description:
      "Pripremamo detaljnu ponudu s kompletnom specifikacijom radova, materijalima i vremenskim planom. Bez skrivenih troškova.",
    duration: "3–5 dana",
  },
  {
    number: "03",
    icon: Compass,
    title: "Planiranje",
    description:
      "Izrada projektne dokumentacije, ishođenje dozvola i priprema gradilišta. Koordiniramo sve nadležne institucije umjesto vas.",
    duration: "2–8 tjedana",
  },
  {
    number: "04",
    icon: HardHat,
    title: "Izvedba",
    description:
      "Naš tim kreće s radovima prema dogovorenom planu. Redoviti izvještaji o napretku, transparentna komunikacija i strogi nadzor kvalitete.",
    duration: "Prema planu",
  },
  {
    number: "05",
    icon: CheckSquare,
    title: "Završna kontrola",
    description:
      "Temeljita inspekcija svih izvedenih radova. Otklanjanje eventualnih nedostataka i tehnički pregled objekta sa stručnim nadzornikom.",
    duration: "3–7 dana",
  },
  {
    number: "06",
    icon: KeyRound,
    title: "Primopredaja",
    description:
      "Predaja ključeva, potpuna dokumentacija objekta, jamstveni list i upute za korištenje. Naš posao ne završava predajom ključa.",
    duration: "1 dan",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="proces" className="section-padding bg-zinc-900/20 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-amber-500/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-amber-400 text-xs font-semibold tracking-widest uppercase">Naš proces</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            Od ideje do{" "}
            <span className="text-gold-gradient">predaje ključa</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Naš provjereni proces osigurava da svaki projekt bude isporučen na
            vrijeme, u okviru budžeta i prema najvišim standardima kvalitete.
          </p>
        </motion.div>

        {/* Steps */}
        <div ref={ref} className="relative">
          {/* Desktop connector line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.8, ease: EASE, delay: 0.3 }}
              className="h-full bg-gradient-to-r from-transparent via-amber-500/30 to-transparent origin-left"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.09, ease: EASE }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Number + Icon circle */}
                <div className="relative mb-6 z-10">
                  {/* Glow on hover */}
                  <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative w-16 h-16 rounded-full bg-zinc-900 border-2 border-zinc-700 group-hover:border-amber-500/60 transition-all duration-400 flex items-center justify-center shadow-xl">
                    <step.icon size={24} className="text-gray-400 group-hover:text-amber-400 transition-colors duration-300" />
                  </div>

                  {/* Step number badge */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <span className="text-black text-[10px] font-black leading-none">{i + 1}</span>
                  </div>
                </div>

                {/* Duration badge */}
                <div className="text-[10px] text-amber-500/70 font-bold tracking-widest uppercase mb-2">
                  {step.duration}
                </div>

                {/* Title */}
                <h3 className="text-white font-bold text-base mb-2.5 group-hover:text-amber-50 transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-xs leading-relaxed max-w-[180px] group-hover:text-gray-400 transition-colors">
                  {step.description}
                </p>

                {/* Connector arrow (between cards, hidden on last) */}
                {i < steps.length - 1 && (
                  <div className="hidden xl:block absolute top-8 -right-4 text-zinc-700 z-20 group-hover:text-amber-500/30 transition-colors">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA below timeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-5">
            Spremi za početak? Konzultacije su{" "}
            <span className="text-amber-400 font-semibold">besplatne i bez obveza.</span>
          </p>
          <button
            onClick={() => document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-shimmer inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-4 rounded-xl transition-colors duration-200 shadow-[0_0_30px_rgba(245,158,11,0.2)] hover:shadow-[0_0_50px_rgba(245,158,11,0.35)] hover:-translate-y-0.5 transition-all"
          >
            Zakaži konzultacije →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
