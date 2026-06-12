"use client";

import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";

const footerLinks = {
  usluge: [
    "Visokogradnja",
    "Niskogradnja",
    "Roh-bau",
    "Adaptacije stanova i kuća",
    "Fasaderski radovi",
    "Uređenje interijera",
    "Ključ u ruke",
  ],
  kompanija: [
    { label: "O nama", href: "#o-nama" },
    { label: "Za investitore", href: "#investitori" },
    { label: "Za privatne klijente", href: "#privatni-klijenti" },
    { label: "Projekti", href: "#projekti" },
    { label: "Kontakt", href: "#kontakt" },
  ],
  pravno: ["Uvjeti korištenja", "Politika privatnosti", "GDPR", "Kolačići"],
};

const socials = [
  { label: "Facebook", short: "FB", href: "#" },
  { label: "Instagram", short: "IG", href: "#" },
  { label: "LinkedIn", short: "in", href: "#" },
];

export default function Footer() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-zinc-950 border-t border-white/6">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-black font-black text-xl">G</span>
              </div>
              <div>
                <div className="text-white font-extrabold text-lg tracking-widest leading-none">GRADEX</div>
                <div className="text-amber-400 text-[10px] tracking-[0.3em] font-semibold uppercase">Konstrukcije</div>
              </div>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Od 1999. gradimo prostore koji traju generacijama. Aktivni na
              području Zagreba, Dalmacije, Istre i Slavonije.
            </p>

            {/* Contact quick links */}
            <div className="flex flex-col gap-3">
              <a href="tel:+38512345678" className="flex items-center gap-2.5 text-gray-500 hover:text-amber-400 text-sm transition-colors group">
                <Phone size={14} className="text-amber-500/60 group-hover:text-amber-400" />
                +385 1 234 5678
              </a>
              <a href="mailto:info@gradex-konstrukcije.hr" className="flex items-center gap-2.5 text-gray-500 hover:text-amber-400 text-sm transition-colors group">
                <Mail size={14} className="text-amber-500/60 group-hover:text-amber-400" />
                info@gradex-konstrukcije.hr
              </a>
              <span className="flex items-center gap-2.5 text-gray-500 text-sm">
                <MapPin size={14} className="text-amber-500/60" />
                Ulica Građevinara 15, Zagreb
              </span>
            </div>
          </div>

          {/* Usluge */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-amber-500" />
              Usluge
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.usluge.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo("#usluge")}
                    className="text-gray-500 hover:text-amber-400 text-sm transition-colors duration-200 text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kompanija */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-amber-500" />
              Kompanija
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.kompanija.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-500 hover:text-amber-400 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Social links */}
            <div className="mt-8">
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
                <span className="w-4 h-0.5 bg-amber-500" />
                Pratite nas
              </h4>
              <div className="flex gap-2">
                {socials.map(({ label, short, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-zinc-800/60 border border-white/8 flex items-center justify-center text-gray-500 hover:text-amber-400 hover:border-amber-500/30 hover:bg-amber-500/8 transition-all duration-200 text-xs font-bold"
                  >
                    {short}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* CTA mini block */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-amber-500" />
              Započnite projekt
            </h4>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              Imate projekt na umu? Kontaktirajte nas za besplatne konzultacije bez obaveza.
            </p>
            <button
              onClick={() => scrollTo("#kontakt")}
              className="group flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-5 py-3 rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 hover:-translate-y-0.5"
            >
              Zatraži ponudu
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Certifications */}
            <div className="mt-8">
              <div className="text-gray-600 text-[10px] font-bold tracking-widest uppercase mb-3">Certifikati</div>
              <div className="flex flex-wrap gap-2">
                {["ISO 9001", "CE Mark", "HGK"].map((cert) => (
                  <span key={cert} className="text-[10px] font-bold text-zinc-500 border border-zinc-700 rounded-md px-2 py-1">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Gradex Konstrukcije d.o.o. Sva prava pridržana.
          </p>
          <div className="flex items-center gap-5">
            {footerLinks.pravno.map((link) => (
              <button key={link} className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
