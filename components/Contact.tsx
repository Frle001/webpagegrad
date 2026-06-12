"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

const projectTypes = [
  "Obiteljska kuća (ključ u ruke)",
  "Stambena zgrada / višestambeni objekt",
  "Poslovni objekt",
  "Roh-bau",
  "Adaptacija stana ili kuće",
  "Fasaderski radovi",
  "Uređenje interijera",
  "Niskogradnja / infrastruktura",
  "Ostalo",
];

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: "+385 1 234 5678",
    sub: "+385 91 234 5678 (mob.)",
    href: "tel:+38512345678",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "info@gradex-konstrukcije.hr",
    sub: "ponude@gradex-konstrukcije.hr",
    href: "mailto:info@gradex-konstrukcije.hr",
  },
  {
    icon: MapPin,
    label: "Adresa",
    value: "Ulica Građevinara 15",
    sub: "10000 Zagreb, Hrvatska",
    href: "#",
  },
  {
    icon: Clock,
    label: "Radno vrijeme",
    value: "Pon–Pet: 08:00 – 17:00",
    sub: "Sub: 09:00 – 13:00",
    href: "#",
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="section-padding bg-zinc-950 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/3 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/2 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-amber-400 text-xs font-semibold tracking-widest uppercase">Kontakt</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-white mb-4">
            Zatražite okvirnu{" "}
            <span className="text-gold-gradient">procjenu</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Pošaljite nam osnovne informacije o projektu i javit ćemo
            vam se s okvirnom procjenom — besplatno, bez obveza.
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {contactInfo.map(({ icon: Icon, label, value, sub, href }) => (
              <a
                key={label}
                href={href}
                className="group flex items-start gap-4 p-5 bg-zinc-900/50 border border-white/6 rounded-2xl hover:border-amber-500/20 hover:bg-zinc-900/80 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/20 transition-colors">
                  <Icon size={18} className="text-amber-400" />
                </div>
                <div>
                  <div className="text-gray-500 text-xs font-semibold tracking-wider uppercase mb-1">
                    {label}
                  </div>
                  <div className="text-white font-semibold text-sm">{value}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{sub}</div>
                </div>
              </a>
            ))}

            {/* Map placeholder */}
            <div className="mt-2 rounded-2xl overflow-hidden border border-white/6 aspect-[4/3] bg-zinc-900/50 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-zinc-800/30" />
              <div className="relative z-10 text-center">
                <MapPin size={32} className="text-amber-500 mx-auto mb-2" />
                <div className="text-gray-400 text-sm font-medium">Zagreb, Hrvatska</div>
                <div className="text-gray-600 text-xs mt-1">Ulica Građevinara 15</div>
              </div>
              {/* Decorative grid lines */}
              <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#f59e0b" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-zinc-900/50 border border-white/6 rounded-2xl p-7 sm:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={32} className="text-green-400" />
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-2">Primili smo vaše informacije!</h3>
                  <p className="text-gray-400">
                    Javit ćemo vam se s okvirnom procjenom unutar 24 sata.
                    Hvala na povjerenju.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-gray-400 text-xs font-semibold tracking-wider uppercase mb-2">
                        Ime i prezime *
                      </label>
                      <input
                        required
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Marko Horvat"
                        className="w-full bg-zinc-800/60 border border-white/8 hover:border-white/15 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 text-sm outline-none transition-all duration-200 focus:bg-zinc-800/80"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs font-semibold tracking-wider uppercase mb-2">
                        E-mail adresa *
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="marko@primjer.hr"
                        className="w-full bg-zinc-800/60 border border-white/8 hover:border-white/15 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 text-sm outline-none transition-all duration-200 focus:bg-zinc-800/80"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-gray-400 text-xs font-semibold tracking-wider uppercase mb-2">
                        Telefon
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+385 91 ..."
                        className="w-full bg-zinc-800/60 border border-white/8 hover:border-white/15 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 text-sm outline-none transition-all duration-200 focus:bg-zinc-800/80"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs font-semibold tracking-wider uppercase mb-2">
                        Vrsta projekta *
                      </label>
                      <select
                        required
                        name="project"
                        value={form.project}
                        onChange={handleChange}
                        className="w-full bg-zinc-800/60 border border-white/8 hover:border-white/15 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-sm outline-none transition-all duration-200 focus:bg-zinc-800/80 appearance-none cursor-pointer text-white"
                        style={{ color: form.project ? "white" : "#4b5563" }}
                      >
                        <option value="" disabled>
                          Odaberi vrstu
                        </option>
                        {projectTypes.map((t) => (
                          <option key={t} value={t} className="bg-zinc-900 text-white">
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-xs font-semibold tracking-wider uppercase mb-2">
                      Poruka *
                    </label>
                    <textarea
                      required
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Opišite projekt — vrsta radova, lokacija (Zagreb, Dalmacija, Istra...), veličina objekta, željeni rok početka..."
                      className="w-full bg-zinc-800/60 border border-white/8 hover:border-white/15 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 text-sm outline-none transition-all duration-200 focus:bg-zinc-800/80 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full flex items-center justify-center gap-2.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-black font-bold py-4 rounded-xl text-base transition-all duration-300 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-0.5"
                  >
                    <Send size={17} className="group-hover:-rotate-12 transition-transform duration-300" />
                    Pošalji upit
                  </button>

                  <p className="text-center text-gray-600 text-xs">
                    Vaši podaci su sigurni i neće biti dijeljeni s trećim stranama.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
