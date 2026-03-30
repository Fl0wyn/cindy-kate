"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Présentation", href: "#presentation" },
  { label: "Vibration musicale", href: "#musique" },
  { label: "Soins & accompagnements", href: "#soins" },
  { label: "Kits créatifs", href: "#kits" },
  { label: "Podcasts", href: "#podcasts" },
  { label: "Mon livre", href: "#livre" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-lg shadow-[0_1px_20px_rgba(196,130,26,0.1)] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="group flex flex-col leading-none">
          <span className="text-lg font-serif font-bold text-warm-brown tracking-wide group-hover:text-gold transition-colors">
            Cindy Kate
          </span>
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold/60 mt-0.5">
            Créatrice de lumière
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs tracking-wide font-medium text-text-muted hover:text-gold transition-colors duration-200 uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="xl:hidden flex flex-col gap-1.5 p-2 group"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`block w-5 h-0.5 bg-gold transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-gold transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-gold transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`xl:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96" : "max-h-0"}`}>
        <div className="bg-cream/98 backdrop-blur-lg border-t border-peach/20 px-6 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 text-sm text-text-muted hover:text-gold transition-colors border-b border-peach/10 last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
