"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ShieldCheck, Clock, FileText, HardHat, Users, Award } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const strengths = [
  {
    icon: Clock,
    title: "Poštivanje rokova",
    text: "Rok je dio ugovora. Svako kašnjenje naše krivicom sankcionirano je ugovornom kaznom — ne ostaje na praznom obećanju.",
  },
  {
    icon: FileText,
    title: "Transparentna ponuda",
    text: "Detaljna specifikacija radova s fiksnom cijenom. Bez naknadnih iznenađenja i skrivenih stavki.",
  },
  {
    icon: HardHat,
    title: "Stručni nadzor na gradilištu",
    text: "Svako gradilište prati ovlašteni nadzorni inženjer koji osigurava kvalitetu izvedbe u svakoj fazi.",
  },
  {
    icon: Users,
    title: "Provjereni kooperanti",
    text: "Surađujemo isključivo s certificiranim kooperantima dugogodišnje suradnje. Bez nepoznatih izvodača.",
  },
  {
    icon: ShieldCheck,
    title: "Garancija na izvedene radove",
    text: "Pisana garancija na sve izvedene radove. Dostupni smo i nakon predaje ključa za eventualne reklamacije.",
  },
  {
    icon: Award,
    title: "ISO 9001 certifikacija",
    text: "Certificirani sustav upravljanja kvalitetom koji osigurava dosljednost i standarde na svakom projektu.",
  },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="o-nama" className="section-padding bg-zinc-900/20 relative overflow-hidden">
      {/* Side accent lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-amber-500/15 to-transparent" />
        <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-amber-500/8 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-start">

          {/* ── Left: Image collage ── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative pt-6"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/60 ring-1 ring-white/6">
              <Image
                src="https://images.unsplash.com/photo-1590725140246-20acddc1ec6d?w=800&q=85"
                alt="Gradex tim na gradilištu"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Caption bar */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="text-white/80 text-xs font-semibold tracking-wider uppercase">
                  Gradilište — Zagreb, 2024.
                </div>
              </div>
            </div>

            {/* Floating secondary image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
              className="absolute -bottom-6 -right-3 sm:-right-6 w-36 sm:w-44 h-28 sm:h-36 rounded-2xl overflow-hidden border-4 border-zinc-950 shadow-2xl shadow-black/70 ring-1 ring-white/8"
            >
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=85"
                alt="Arhitektonski plan"
                fill
                className="object-cover"
                sizes="180px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>

            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.82, rotate: -6 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
              className="absolute -top-2 -left-3 sm:-left-6 glass-card-strong rounded-2xl px-5 py-4 shadow-2xl gold-glow z-10"
            >
              <div className="text-amber-400 font-heading font-black text-3xl leading-none">
                25<span className="text-2xl">+</span>
              </div>
              <div className="text-gray-300 text-xs font-semibold mt-1 tracking-wide">
                Godina iskustva
              </div>
              <div className="text-gray-600 text-[10px] mt-0.5">Osnivanje: 1999.</div>
            </motion.div>

            {/* Decorative dots grid */}
            <div
              className="absolute -bottom-4 -left-8 w-24 h-24 opacity-20 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(245,158,11,0.6) 1px, transparent 1px)",
                backgroundSize: "10px 10px",
              }}
            />
          </motion.div>

          {/* ── Right: Text + strengths ── */}
          <div ref={ref} className="lg:pt-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
                <span className="text-amber-400 text-[10px] font-bold tracking-[0.3em] uppercase">O nama</span>
              </div>

              <h2 className="font-heading text-4xl sm:text-5xl font-black text-white mb-5 leading-[1.05]">
                Preciznost i{" "}
                <span className="text-gold-gradient">pouzdanost</span>
                <br />
                kao temelj svakog{" "}
                <span className="italic">projekta</span>
              </h2>

              <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-5">
                Gradex Konstrukcije d.o.o. od 1999. godine izvodi građevinske
                radove diljem Hrvatske — od Zagreba i okolice, do Dalmacije,
                Istre i Slavonije. Više od 120 realiziranih projekata govori
                umjesto nas.
              </p>

              <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-10">
                Naš tim od 40+ stručnjaka — inženjera, voditelja projekata i
                vrsnih obrtnika — svakodnevno radi na realizaciji stambenih,
                poslovnih i industrijskih objekata. Svaki projekt tretiramo
                kao da gradimo za sebe.
              </p>
            </motion.div>

            {/* Strengths grid */}
            <div className="grid sm:grid-cols-2 gap-3">
              {strengths.map(({ icon: Icon, title, text }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: EASE }}
                  className="flex gap-3 p-4 rounded-xl bg-zinc-800/25 border border-white/5 hover:border-amber-500/18 hover:bg-zinc-800/45 transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/18 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-amber-500/18 transition-colors">
                    <Icon size={14} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm mb-1">{title}</div>
                    <div className="text-gray-500 text-xs leading-relaxed">{text}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
