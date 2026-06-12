"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Building2, Hammer, Layers, Wrench, Paintbrush, Home, Key } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    num: "01",
    icon: Building2,
    title: "Visokogradnja",
    description:
      "Izgradnja stambenih zgrada, obiteljskih kuća i poslovnih objekata. Cijeli proces — od armiranobetonske konstrukcije do završnih obloga — u vlastitoj izvedbi.",
    tag: "Stambeno · Poslovno",
    accentColor: "text-sky-400",
    iconBg: "bg-sky-500/10 border-sky-500/20 group-hover:bg-sky-500/18",
    hoverBorder: "hover:border-sky-500/20",
    featured: false,
  },
  {
    num: "02",
    icon: Hammer,
    title: "Niskogradnja",
    description:
      "Izvedba temeljnih radova, AB ploča, potpornih zidova i priprema terena. Jamčimo kvalitetu temelja — i u zahtjevnim geološkim uvjetima.",
    tag: "Infrastruktura",
    accentColor: "text-stone-300",
    iconBg: "bg-stone-500/10 border-stone-500/20 group-hover:bg-stone-500/18",
    hoverBorder: "hover:border-stone-500/20",
    featured: false,
  },
  {
    num: "03",
    icon: Layers,
    title: "Roh-bau",
    description:
      "Izvedba grube konstrukcije — temelji, AB skelet, zidanje, krovište — bez završnih radova. Idealno za investitore koji sami organiziraju unutarnje uređenje.",
    tag: "Konstrukcija",
    accentColor: "text-violet-400",
    iconBg: "bg-violet-500/10 border-violet-500/20 group-hover:bg-violet-500/18",
    hoverBorder: "hover:border-violet-500/20",
    featured: false,
  },
  {
    num: "04",
    icon: Wrench,
    title: "Adaptacije stanova i kuća",
    description:
      "Kompletna obnova stambenih prostora: rušenje i pregradnja, instalacije, podovi, keramika, žbuka. Radimo s rokovima koji se poštuju.",
    tag: "Renovacija",
    accentColor: "text-orange-400",
    iconBg: "bg-orange-500/10 border-orange-500/20 group-hover:bg-orange-500/18",
    hoverBorder: "hover:border-orange-500/20",
    featured: false,
  },
  {
    num: "05",
    icon: Paintbrush,
    title: "Fasaderski radovi",
    description:
      "Topla fasada (ETICS sustav), dekorativne žbuke i sanacija postojećih fasada. Dugotrajan izgled, bolja energetska klasa i niži troškovi grijanja.",
    tag: "Fasada · Energetika",
    accentColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10 border-emerald-500/20 group-hover:bg-emerald-500/18",
    hoverBorder: "hover:border-emerald-500/20",
    featured: false,
  },
  {
    num: "06",
    icon: Home,
    title: "Uređenje interijera",
    description:
      "Podovi, obloge, gips, stolarija, sanitarije i kompletna oprema prostora. Surađujemo s provjerenim dobavljačima materijala za svaki budžet.",
    tag: "Interijer",
    accentColor: "text-rose-400",
    iconBg: "bg-rose-500/10 border-rose-500/20 group-hover:bg-rose-500/18",
    hoverBorder: "hover:border-rose-500/20",
    featured: false,
  },
  {
    num: "07",
    icon: Key,
    title: "Ključ u ruke",
    description:
      "Preuzimamo kompletnu organizaciju vašeg projekta: od ishođenja dozvola i projektne dokumentacije, koordinacije svih obrtnika i kooperanata, do predaje gotovog objekta s jamstvenim listom. Jedan sugovornik, jedan ugovor — bez stresa.",
    tag: "Kompletan projekt",
    accentColor: "text-amber-400",
    iconBg: "bg-amber-500/10 border-amber-500/20 group-hover:bg-amber-500/20",
    hoverBorder: "hover:border-amber-500/30",
    featured: true,
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const card: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="usluge" className="section-padding bg-zinc-950 relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-32 left-1/3 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-20 right-1/4 w-[350px] h-[350px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.035) 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-amber-400 text-[10px] font-bold tracking-[0.3em] uppercase">Naše usluge</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            Sve što trebate za{" "}
            <span className="text-gold-gradient">uspješnu gradnju</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Od roh-baua i fasade do ključa u ruke — izvodimo sve faze gradnje
            i renovacije, sami ili u koordinaciji s provjerenim kooperantima.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={card}
              className={`group relative rounded-2xl p-6 sm:p-7 border overflow-hidden cursor-default transition-all duration-350
                ${s.featured
                  ? "border-amber-500/25 bg-gradient-to-br from-amber-500/6 to-transparent hover:border-amber-500/45 hover:shadow-[0_0_40px_rgba(245,158,11,0.08)] sm:col-span-2 lg:col-span-3"
                  : `border-white/6 bg-zinc-900/30 hover:bg-zinc-900/50 ${s.hoverBorder}`
                }
                hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30`}
            >
              {/* Featured badge */}
              {s.featured && (
                <div className="absolute top-4 right-4 bg-amber-500 text-black text-[9px] font-black px-2.5 py-1 rounded-full tracking-widest uppercase">
                  Popular
                </div>
              )}

              {/* Decorative number */}
              <div className="label-number absolute bottom-3 right-4 text-7xl">
                {s.num}
              </div>

              <div className={`relative z-10 ${s.featured ? "lg:flex lg:gap-10 lg:items-start" : ""}`}>
                {/* Icon */}
                <div className={`w-11 h-11 rounded-xl border ${s.iconBg} flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 flex-shrink-0`}>
                  <s.icon size={20} className={s.accentColor} />
                </div>

                <div className={s.featured ? "lg:flex-1" : ""}>
                  {/* Tag */}
                  <div className={`text-[10px] font-bold tracking-[0.25em] uppercase mb-2 ${s.accentColor} opacity-70`}>
                    {s.tag}
                  </div>

                  {/* Title */}
                  <h3 className="text-white font-bold text-lg sm:text-xl leading-snug mb-3 group-hover:text-amber-50 transition-colors duration-300">
                    {s.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
                    {s.description}
                  </p>

                  {/* Hover arrow reveal */}
                  <div className="mt-5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    <span className={`text-sm font-semibold ${s.accentColor}`}>Saznaj više</span>
                    <span className={`text-sm ${s.accentColor} group-hover:translate-x-1 inline-block transition-transform duration-300`}>
                      →
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
