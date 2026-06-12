"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Clock, HardHat, MessageCircle, ArrowRight, Home } from "lucide-react";
import Image from "next/image";

const EASE = [0.22, 1, 0.36, 1] as const;

const promises = [
  {
    icon: MessageCircle,
    title: "Osobni voditelj projekta",
    text: "Svaki klijent dobiva dedicirani kontakt — jednu osobu koja prati cijeli projekt i uvijek je dostupna za vaša pitanja.",
  },
  {
    icon: HardHat,
    title: "Pomažemo s dozvolama",
    text: "Ishođenje građevinske dozvole, komunalnog doprinosa i svih potrebnih suglasnosti — organiziramo umjesto vas.",
  },
  {
    icon: Clock,
    title: "Rokovi su dio ugovora",
    text: "Svako kašnjenje koje nastane naše krivicom sankcionirano je ugovornom kaznom. Nema praznih obećanja.",
  },
  {
    icon: Heart,
    title: "Garancija na izvedene radove",
    text: "Pisana garancija na sve izvedene radove. I nakon predaje ključeva ostajemo dostupni za eventualne reklamacije.",
  },
];

export default function ForPrivateClients() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="privatni-klijenti" className="section-padding bg-zinc-900/20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-amber-500/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">

          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative pt-4"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/60 ring-1 ring-white/6">
              <Image
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=85"
                alt="Uređenje obiteljske kuće"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-white/80 text-xs font-semibold tracking-wider uppercase mb-1">
                  Obiteljska kuća — Sesvete, 2024.
                </div>
                <div className="text-gray-400 text-xs">Ključ u ruke · 180 m²</div>
              </div>
            </div>

            {/* Floating stat */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              className="absolute -bottom-5 -right-3 sm:-right-6 glass-card-strong rounded-2xl px-5 py-4 shadow-2xl z-10"
            >
              <div className="text-amber-400 font-heading font-black text-2xl leading-none mb-1">
                98%
              </div>
              <div className="text-gray-300 text-xs font-semibold">zadovoljnih klijenata</div>
              <div className="text-gray-600 text-[10px] mt-0.5">prema internoj anketi</div>
            </motion.div>

            {/* Decorative dots */}
            <div
              className="absolute -bottom-4 -left-8 w-24 h-24 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(245,158,11,0.6) 1px, transparent 1px)",
                backgroundSize: "10px 10px",
              }}
            />
          </motion.div>

          {/* Right: Content */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
                <Home size={11} className="text-amber-400" />
                <span className="text-amber-400 text-[10px] font-bold tracking-[0.3em] uppercase">
                  Za privatne klijente
                </span>
              </div>

              <h2 className="font-heading text-4xl sm:text-5xl font-black text-white mb-5 leading-[1.05]">
                Gradimo vaš{" "}
                <span className="text-gold-gradient">dom</span>
                <br />
                s pažnjom i{" "}
                <span className="italic">stručnošću</span>
              </h2>

              <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-4">
                Gradnja ili adaptacija vlastitog doma nije samo projekt — to je
                jedna od najvećih odluka u životu. Zato smo tu da vam olakšamo
                cijeli put: od prve ideje do useljenja.
              </p>

              <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-8">
                Pošaljite nam osnovne informacije o projektu i javit ćemo vam se
                s okvirnom procjenom — bez obveza, bez skrivenih troškova.
              </p>
            </motion.div>

            {/* Promises */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {promises.map(({ icon: Icon, title, text }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: EASE }}
                  className="flex gap-3 p-4 rounded-xl bg-zinc-800/25 border border-white/5 hover:border-amber-500/18 hover:bg-zinc-800/40 transition-all duration-300 group"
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

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
              onClick={() =>
                document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-shimmer group flex items-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold px-7 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 hover:-translate-y-0.5"
            >
              Pošaljite nam projekt
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
