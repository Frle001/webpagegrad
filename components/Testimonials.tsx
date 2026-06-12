"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Star } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const testimonials = [
  {
    name: "Marko Horvat",
    role: "Direktor",
    company: "Horvat Grupa d.o.o.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    text: "Gradex Konstrukcije su izgradili naš poslovni centar u Jankomiru točno prema planu i budžetu. Komunikacija je bila besprijekorna od prvog dana — uvijek dostupni, uvijek transparentni. Preporučujem ih bez rezerve svima koji traže ozbiljnog građevinskog partnera.",
    project: "Poslovni centar Jankomir",
    year: "2023",
    rating: 5,
    featured: true,
  },
  {
    name: "Ana Kovačević",
    role: "Privatna investitorica",
    company: "Split",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    text: "Renovirali su naš stan od 120 m² u centru Splita za samo 8 tjedana. Svaki detalj precizno isporučen. Nula iznenađenja na kraju. Pravi profesionalci.",
    project: "Adaptacija stana, Split",
    year: "2024",
    rating: 5,
    featured: false,
  },
  {
    name: "Ivan Blažević",
    role: "CEO",
    company: "Blažević Logistika d.d.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    text: "Industrijska hala od 8.000 m² završena u rekordnom roku. Gradex tim je pokazao iznimnu stručnost. Kvaliteta iznad očekivanja. Već planiramo proširenje s njima.",
    project: "Logistički centar Dugopolje",
    year: "2022",
    rating: 5,
    featured: false,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const featured = testimonials[0];
  const rest = testimonials.slice(1);

  return (
    <section className="section-padding bg-zinc-900/20 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-40"
          style={{ background: "radial-gradient(ellipse, rgba(245,158,11,0.04) 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-amber-400 text-[10px] font-bold tracking-[0.3em] uppercase">
              Recenzije klijenata
            </span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-white mb-3">
            Što kažu naši{" "}
            <span className="text-gold-gradient">zadovoljni</span>
            <br className="hidden sm:block" />
            {" klijenti"}
          </h2>
          <p className="text-gray-500 text-base max-w-lg mx-auto leading-relaxed">
            Naša reputacija temelji se na isporučenim projektima, ne na obećanjima.
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-5 gap-5">
          {/* Featured testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-3 relative bg-zinc-900/60 border border-white/8 rounded-2xl p-8 sm:p-10 overflow-hidden group hover:border-amber-500/18 transition-all duration-400"
          >
            {/* Large decorative quote */}
            <div
              className="absolute top-4 right-6 font-heading font-black leading-none select-none pointer-events-none"
              style={{
                fontSize: "10rem",
                color: "rgba(245,158,11,0.06)",
                lineHeight: 1,
              }}
            >
              "
            </div>

            {/* Gold top border */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500/60 via-amber-400/30 to-transparent" />

            <Stars count={featured.rating} />

            <blockquote className="font-heading text-lg sm:text-xl text-white/90 italic leading-relaxed my-6 relative z-10">
              &ldquo;{featured.text}&rdquo;
            </blockquote>

            {/* Project tag */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/6">
              <div className="section-separator" />
              <span className="text-amber-500/70 text-[10px] font-bold tracking-widest uppercase">
                {featured.project} · {featured.year}
              </span>
            </div>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber-500/25 flex-shrink-0">
                <Image
                  src={featured.avatar}
                  alt={featured.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <div className="text-white font-bold text-base">{featured.name}</div>
                <div className="text-gray-500 text-sm">
                  {featured.role} · {featured.company}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Smaller testimonials */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {rest.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.12, ease: EASE }}
                className="flex-1 relative bg-zinc-900/50 border border-white/7 rounded-2xl p-6 overflow-hidden group hover:border-amber-500/18 transition-all duration-400 hover:-translate-y-0.5"
              >
                {/* Subtle quote */}
                <div
                  className="absolute top-2 right-4 font-heading font-black select-none pointer-events-none leading-none"
                  style={{ fontSize: "5rem", color: "rgba(245,158,11,0.05)" }}
                >
                  "
                </div>

                <Stars count={t.rating} />

                <p className="text-gray-300 text-sm leading-relaxed my-4 italic">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="text-amber-500/60 text-[10px] font-bold tracking-widest uppercase mb-4 pb-3 border-b border-white/5">
                  {t.project} · {t.year}
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden border border-amber-500/20 flex-shrink-0">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="36px"
                    />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role} · {t.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certification strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-14 pt-8 border-t border-white/5"
        >
          <p className="text-center text-gray-600 text-[10px] font-bold tracking-[0.3em] uppercase mb-5">
            Certifikati i članstva
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {["ISO 9001:2015", "CE Mark", "HGK Član", "HUKA", "Gradnja Godine '22"].map((cert) => (
              <span
                key={cert}
                className="text-zinc-600 hover:text-zinc-400 text-xs font-semibold tracking-widest uppercase transition-colors cursor-default"
              >
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
