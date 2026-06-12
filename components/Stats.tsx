"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const EASE = [0.22, 1, 0.36, 1] as const;

const stats = [
  {
    value: 120,
    suffix: "+",
    label: "Završenih projekata",
    sub: "Stambeni, poslovni, industrijski",
    index: "01",
  },
  {
    value: 25,
    suffix: "+",
    label: "Godina iskustva",
    sub: "Na tržištu od 1999. godine",
    index: "02",
  },
  {
    value: 40,
    suffix: "+",
    label: "Stručnjaka u timu",
    sub: "Arhitekti, inženjeri, obrtnici",
    index: "03",
  },
  {
    value: 98,
    suffix: "%",
    label: "Zadovoljnih klijenata",
    sub: "Na temelju anketa po predaji",
    index: "04",
  },
];

function Counter({
  to,
  suffix,
  duration = 2.2,
}: {
  to: number;
  suffix: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = Math.round(duration * 60);
    const timer = setInterval(() => {
      frame++;
      // Ease-out curve: fast start, slow end
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setCount(Math.round(progress * to));
      if (frame >= totalFrames) clearInterval(timer);
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=75"
          alt="Grad iz zraka"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-zinc-950/91" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-transparent to-zinc-950/70" />
        {/* Diagonal gold stripe texture */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg,#f59e0b 0,#f59e0b 1px,transparent 0,transparent 50%)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative z-10 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-5">
              <span className="text-amber-400 text-[10px] font-bold tracking-[0.3em] uppercase">Naši rezultati</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl font-black text-white">
              Brojevi koji{" "}
              <span className="text-gold-gradient">govore</span> sami
            </h2>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                className="group relative"
              >
                {/* Card */}
                <div className="relative m-2 sm:m-3 p-7 sm:p-8 rounded-2xl glass-card hover:border-amber-500/15 transition-all duration-400 hover:-translate-y-1 overflow-hidden">
                  {/* Decorative index number */}
                  <div className="absolute top-3 right-4 label-number text-6xl leading-none">
                    {stat.index}
                  </div>

                  {/* Animated number */}
                  <div className="font-heading text-5xl sm:text-6xl lg:text-7xl font-black text-gold-gradient leading-none mb-4">
                    <Counter to={stat.value} suffix={stat.suffix} />
                  </div>

                  {/* Animated bottom line */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "36px" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 + i * 0.1, ease: EASE }}
                    className="h-0.5 bg-amber-500/50 mb-4"
                  />

                  <div className="text-white font-semibold text-base mb-1.5 leading-snug">
                    {stat.label}
                  </div>
                  <div className="text-gray-500 text-xs leading-relaxed">{stat.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
