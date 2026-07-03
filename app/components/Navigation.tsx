"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/clinic",   label: "Klinika" },
  { href: "/doctors",  label: "Həkimlər" },
  { href: "/academy",  label: "Akademiya" },
  { href: "/trainers", label: "Təlimçilər" },
  { href: "/contact",  label: "Əlaqə" },
];

export default function Navigation() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(243,244,240,0.94)" : "rgba(243,244,240,0.70)",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "blur(8px)",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(180%)" : "blur(8px)",
          boxShadow: scrolled ? "0 1px 0 rgba(96,119,106,0.18)" : "none",
        }}
      >
        <nav className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div
              className="w-9 h-9 rounded-[11px] flex items-center justify-center text-[#FFFFFF] text-[15px] font-bold"
              style={{
                background: "linear-gradient(135deg, #60776A 0%, #60776A 100%)",
                boxShadow: "0 2px 10px rgba(96,119,106,0.32)",
                fontFamily: "var(--font-montserrat)",
              }}
            >
              L
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[19px] font-semibold tracking-wide text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>
                Luminae
              </span>
              <span className="text-[8px] tracking-[0.3em] uppercase text-[#4F6359]/70 -mt-0.5">Clinic & Academy</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-[10px] text-[14px] font-medium transition-all duration-150 ${
                    isActive
                      ? "text-[#4F6359] bg-[#60776A]/10"
                      : "text-[#475569] hover:text-[#FFFFFF] hover:bg-[#E8EBE5]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/book"
              className="px-4 py-2 rounded-[10px] text-[14px] font-semibold transition-all duration-150 bg-[#F3F4F0] border-[1.5px] border-[#1E2925] text-[#1E2925] hover:border-[#60776A] hover:text-[#4F6359]"
            >
              Görüş Rezerv Et
            </Link>
            <Link
              href="/enroll"
              className="px-4 py-2 rounded-[10px] text-[14px] font-bold transition-all duration-150 hover:-translate-y-px"
              style={{
                background: "linear-gradient(135deg, #60776A 0%, #60776A 100%)",
                color: "#FFFFFF",
                boxShadow: "0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(96,119,106,0.30)",
              }}
            >
              Akademiyaya Qoşul
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-[10px] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Menyunu bağla" : "Menyunu aç"}
            style={{ background: menuOpen ? "rgba(96,119,106,0.10)" : "transparent" }}
          >
            <span className="block w-5 h-[1.5px] bg-slate-700 transition-all duration-200 origin-center"
              style={{ transform: menuOpen ? "translateY(3.25px) rotate(45deg)" : "none" }} />
            <span className="block w-5 h-[1.5px] bg-slate-700 transition-all duration-200"
              style={{ opacity: menuOpen ? 0 : 1 }} />
            <span className="block w-5 h-[1.5px] bg-slate-700 transition-all duration-200 origin-center"
              style={{ transform: menuOpen ? "translateY(-3.25px) rotate(-45deg)" : "none" }} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-300"
        style={{ pointerEvents: menuOpen ? "auto" : "none", opacity: menuOpen ? 1 : 0 }}
      >
        <button
          className="absolute inset-0 w-full h-full border-0 cursor-default"
          style={{ background: "rgba(30,41,37,0.5)", backdropFilter: "blur(4px)" }}
          onClick={() => setMenuOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMenuOpen(false)}
          aria-label="Menyunu bağla"
          tabIndex={0}
        />

        <div
          className="absolute top-0 right-0 bottom-0 w-[280px] flex flex-col"
          style={{
            background: "#F3F4F0",
            boxShadow: "-24px 0 80px rgba(0,0,0,0.14)",
            transform: menuOpen ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.3s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div className="flex items-center justify-between px-6 h-[72px] border-b" style={{ borderColor: "#DDE3DC" }}>
            <span className="text-[20px] font-semibold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>
              Luminae
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] text-slate-400 hover:text-slate-600 transition-colors"
              style={{ background: "#E8EBE5" }}
            >
              ✕
            </button>
          </div>

          <div className="flex-1 px-4 py-4 overflow-y-auto">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-[12px] text-[15px] font-medium transition-all mb-1"
                  style={{
                    color:      isActive ? "#4F6359" : "#475569",
                    background: isActive ? "rgba(96,119,106,0.10)" : "transparent",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="px-4 pb-8 pt-2 flex flex-col gap-3 mt-2" style={{ borderTop: "1px solid #DDE3DC" }}>
            <Link href="/book" className="btn-secondary text-center justify-center">
              Görüş Rezerv Et
            </Link>
            <Link href="/enroll" className="btn-primary text-center justify-center">
              Akademiyaya Qoşul
            </Link>
          </div>
        </div>
      </div>

      <div className="h-[72px]" />
    </>
  );
}
