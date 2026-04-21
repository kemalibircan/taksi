"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, CarFront } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Hakkımızda", href: "#hakkimizda" },
    { name: "Hizmetler", href: "#hizmetler" },
    { name: "Araçlarımız", href: "#araclarimiz" },
    { name: "Nasıl Çalışır?", href: "#nasil-calisir" },
    { name: "S.S.S", href: "#sss" },
    { name: "İletişim", href: "#iletisim" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      )}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center transform group-hover:-rotate-12 transition-transform duration-300 shadow-md">
              <CarFront className="w-6 h-6 text-dark" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-none tracking-tight text-dark">OSMANBEY</span>
              <span className="text-xs font-semibold tracking-widest text-primary-dark">TAKSİ</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <a
              href="tel:+905555555555"
              className="group flex items-center gap-2 bg-dark text-white px-5 py-2.5 rounded-full hover:bg-primary hover:text-dark transition-all duration-300 font-semibold text-sm shadow-lg shadow-dark/20 hover:shadow-primary/30"
            >
              <Phone className="w-4 h-4 group-hover:animate-pulse" />
              <span>Hemen Ara</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-dark bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl py-4 px-6 flex flex-col gap-4 animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-slate-800 py-3 border-b border-slate-50 last:border-0"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="tel:+905555555555"
            className="flex items-center justify-center gap-2 bg-primary text-dark px-5 py-4 rounded-xl font-bold text-lg mt-2 shadow-lg shadow-primary/20"
          >
            <Phone className="w-5 h-5" />
            <span>Taksi Çağır</span>
          </a>
        </div>
      )}
    </nav>
  );
}
