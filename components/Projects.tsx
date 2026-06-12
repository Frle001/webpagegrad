"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { MapPin, Calendar, ArrowUpRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const categories = ["Sve", "Stambeno", "Komercijalno", "Renovacija", "Industrijsko"];

const projects = [
  {
    id: 1,
    title: "Moderna obiteljska kuća",
    location: "Sesvete, Zagreb",
    year: "2024",
    category: "Stambeno",
    area: "420 m²",
    description:
      "Suvremena obiteljska vila s bazenom i dvostrukom garažom. Energetski razred A+, geotermalna pumpa topline, pametna kuća sustav.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&q=85",
    span: "wide",
  },
  {
    id: 2,
    title: "Stambena zgrada Sopnica",
    location: "Sopnica, Zagreb",
    year: "2023",
    category: "Stambeno",
    area: "3.200 m²",
    description:
      "Stambena zgrada s 24 stana. Podzemna garaža, lift, terasa na krovu. Energetski razred B.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=85",
    span: "normal",
  },
  {
    id: 3,
    title: "Poslovni kompleks Jankomir",
    location: "Jankomir, Zagreb",
    year: "2023",
    category: "Komercijalno",
    area: "8.500 m²",
    description:
      "Moderan poslovni park s četiri zgrade ukupne površine 8.500 m². Parking za 200 vozila, zelene površine, suvremena infrastruktura.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=85",
    span: "wide",
  },
  {
    id: 4,
    title: "Adaptacija penthouse apartmana",
    location: "Gornji Grad, Zagreb",
    year: "2024",
    category: "Renovacija",
    area: "180 m²",
    description:
      "Kompletna rekonstrukcija penthouse stana od 180 m² u potpuno suvremeni luksuzni prostor s pogledom na grad.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=85",
    span: "normal",
  },
  {
    id: 5,
    title: "Industrijska hala Dugopolje",
    location: "Dugopolje, Split",
    year: "2022",
    category: "Industrijsko",
    area: "12.000 m²",
    description:
      "Logistički centar s uredskim dijelom, dokovima za istovar i solarnim panelima na krovu.",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=900&q=85",
    span: "normal",
  },
  {
    id: 6,
    title: "Rezidencija Opatija",
    location: "Opatija, Kvarner",
    year: "2024",
    category: "Stambeno",
    area: "850 m²",
    description:
      "Ekskluzivna vila s pogledom na more. Bazen, spa zona, vinski podrum. Kompletna implementacija prema željama investitora.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85",
    span: "normal",
  },
];

type Project = typeof projects[0];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay: index * 0.09, ease: EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden cursor-pointer rounded-2xl
        ${project.span === "wide" ? "lg:col-span-2 aspect-[16/7]" : "aspect-[4/3]"}`}
    >
      {/* ── Image layer ── */}
      <motion.div
        animate={{ scale: hovered ? 1.06 : 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="absolute inset-0"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px"
        />
      </motion.div>

      {/* ── Cinematic gradient overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

      {/* ── Hover tint ── */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-black/35"
      />

      {/* ── Top gold border reveal ── */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 via-amber-400 to-transparent origin-left z-20"
      />

      {/* ── Category badge ── */}
      <div className="absolute top-4 left-4 z-20 bg-amber-500/90 backdrop-blur-sm text-black text-[10px] font-black px-3 py-1.5 rounded-full tracking-widest uppercase shadow-lg">
        {project.category}
      </div>

      {/* ── Arrow icon ── */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="absolute top-4 right-4 z-20 w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30"
          >
            <ArrowUpRight size={17} className="text-black" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Decorative project number ── */}
      <div className="absolute top-1/2 right-5 -translate-y-1/2 z-10 label-number text-[7rem] sm:text-[9rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 select-none">
        {num}
      </div>

      {/* ── Bottom info panel ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-6">
        <motion.div
          animate={{ y: hovered ? -6 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <h3 className="font-heading text-white font-bold text-xl sm:text-2xl mb-2 leading-tight">
            {project.title}
          </h3>
          <div className="flex flex-wrap items-center gap-3 text-gray-300 text-sm">
            <span className="flex items-center gap-1.5">
              <MapPin size={12} className="text-amber-400" />
              {project.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={12} className="text-amber-400" />
              {project.year}
            </span>
            <span className="text-amber-500/70 font-medium text-xs tracking-wider">
              {project.area}
            </span>
          </div>
        </motion.div>

        {/* Description slides up on hover */}
        <motion.div
          initial={false}
          animate={hovered ? { opacity: 1, height: "auto", marginTop: 12 } : { opacity: 0, height: 0, marginTop: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="overflow-hidden"
        >
          <p className="text-gray-300 text-sm leading-relaxed">
            {project.description}
          </p>
        </motion.div>
      </div>

      {/* ── Subtle inner shadow on hover ── */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{ boxShadow: "inset 0 0 0 1.5px rgba(245,158,11,0.2)" }}
      />
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("Sve");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeCategory === "Sve"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projekti" className="section-padding bg-zinc-950 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-30"
          style={{ background: "radial-gradient(ellipse, rgba(245,158,11,0.04) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-500/8 border border-amber-500/18 rounded-full px-4 py-1.5 mb-5">
              <span className="text-amber-400 text-[10px] font-bold tracking-[0.3em] uppercase">Naši projekti</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl font-black text-white leading-[1.05]">
              Radovi koji{" "}
              <span className="text-gold-gradient">govore</span>
              <br />
              <span className="italic">sami za sebe</span>
            </h2>
          </div>
          <div className="sm:text-right max-w-xs">
            <div className="font-heading text-5xl font-black text-gold-gradient leading-none mb-1">120+</div>
            <p className="text-gray-500 text-sm leading-snug">
              realiziranih projekata diljem Hrvatske
            </p>
          </div>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-250 ${
                activeCategory === cat
                  ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                  : "bg-zinc-800/50 text-gray-400 border border-white/7 hover:border-white/18 hover:text-gray-200 hover:bg-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
