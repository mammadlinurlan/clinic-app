"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import Link from "next/link";
import {
  ArrowRight, Clock, MapPin, Award, Sparkles, Zap,
  Droplets, Layers, Activity, Star, ChevronRight,
  GraduationCap, Stethoscope, Users, FlaskConical,
  ShieldCheck, Trophy,
} from "lucide-react";

const HERO_STAT_ICONS = [Users, ShieldCheck, Trophy, Star];
import { services, trainers, stats, programs } from "./lib/data";
import { TRAINER_PHOTOS } from "./lib/portraits";
import HeroVideo from "./components/HeroVideo";
import TestimonialsSlider from "./components/TestimonialsSlider";
import MobileSlider from "./components/MobileSlider";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "botox":             <Sparkles className="w-5 h-5" />,
  "fillers":           <Droplets className="w-5 h-5" />,
  "laser-resurfacing": <Zap className="w-5 h-5" />,
  "prp-therapy":       <FlaskConical className="w-5 h-5" />,
  "chemical-peel":     <Layers className="w-5 h-5" />,
  "microneedling":     <Activity className="w-5 h-5" />,
  "hifu":              <Zap className="w-5 h-5" />,
  "body-contouring":   <Activity className="w-5 h-5" />,
};

const TRAINER_BG: Record<string, string> = {
  "dr-emma-wilson":   "linear-gradient(160deg, #1e0f2e 0%, #2d1a44 60%, #3a2258 100%)",
  "dr-rafael-costa":  "linear-gradient(160deg, #0a1628 0%, #12243e 60%, #1a3052 100%)",
  "dr-yuki-tanaka":   "linear-gradient(160deg, #2a0a14 0%, #3d1020 60%, #521630 100%)",
  "dr-pierre-dubois": "linear-gradient(160deg, #0a1e1c 0%, #102e2a 60%, #1a3e38 100%)",
};


export default function LandingPage() {
  const [hoveredPath, setHoveredPath] = useState<"clinic" | "academy" | null>(null);
  const featuredServices = services.filter((s) => s.popular).slice(0, 3);
  const featuredTrainers = trainers.filter((t) => t.featured);
  const featuredPrograms = programs.slice(0, 3);

  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".gs-overline", { y: 18, opacity: 0, duration: 0.55, delay: 0.2 })
        .from(".gs-h1", { y: 36, opacity: 0, duration: 0.75 }, "-=0.3")
        .from(".gs-p", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
        .from(".gs-btns > *", { y: 14, opacity: 0, duration: 0.5, stagger: 0.12 }, "-=0.35")
        .from(".gs-seal", { scale: 0.7, opacity: 0, duration: 0.8, ease: "back.out(1.5)" }, "-=0.6");

      gsap.from(".gs-stat", {
        scrollTrigger: { trigger: ".gs-stats-ribbon", start: "top 92%", once: true },
        y: 24, opacity: 0, duration: 0.55, stagger: 0.12, ease: "power2.out",
      });
    },
    { scope: heroRef }
  );

  return (
    <div className="overflow-hidden">

      {/* ═══════════════════════════════ HERO ═══════════════════════════════ */}
      <section
        ref={heroRef}
        style={{ position: "relative", minHeight: "70vh", overflow: "hidden" }}
      >
        {/* ── Video: position:absolute fills the 70vh section ── */}
        <HeroVideo />

        {/* ── Overlay: dark-to-transparent from bottom, subtle overall dim ── */}
        <div aria-hidden="true" style={{
          position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
          background: "linear-gradient(to top, rgba(14,20,18,0.82) 0%, rgba(14,20,18,0.38) 55%, rgba(14,20,18,0.12) 100%)",
        }} />

        {/* ── Content: pinned to bottom-left of the video ── */}
        <div style={{ position: "relative", zIndex: 2, minHeight: "70vh", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
          className="max-w-360 mx-auto px-6 lg:px-16 pb-14 lg:pb-20">

          <span className="gs-overline inline-block text-white/60 text-xs font-semibold tracking-[0.28em] uppercase mb-5">
            Estetikada Elm və Sənət
          </span>

          <h1
            className="gs-h1 font-light text-white leading-[1.1] mb-6"
            style={{ fontSize: "clamp(40px, 5.5vw, 72px)", letterSpacing: "-0.01em" }}
          >
            Gözəllik Peşəkarlıqla<br />
            <span style={{ color: "#A9C4B5" }}>Buluşur</span>
          </h1>

          <p className="gs-p text-white/70 text-base leading-relaxed mb-8" style={{ maxWidth: 460 }}>
            Sahənin ən tanınmış ekspertlərinin rəhbərliyi altında dünya səviyyəli estetik müalicələr və eksklüziv canlı tədris proqramları.
          </p>

          <div className="gs-btns flex flex-wrap items-center gap-3">
            <Link
              href="/book"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              style={{ background: "linear-gradient(135deg, #60776A, #4F6359)", boxShadow: "0 8px 24px rgba(96,119,106,0.4)" }}
            >
              Görüş Rezerv Et <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/academy"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white/90 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,0.22)" }}
            >
              Akademiyaya Bax <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* ── Rotating seal ── */}
        <div
          className="gs-seal absolute top-10 right-10 lg:top-14 lg:right-14 w-24 h-24 rounded-full flex items-center justify-center pointer-events-none"
          style={{ zIndex: 3, background: "rgba(255,255,255,0.10)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.18)" }}
        >
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_22s_linear_infinite]">
            <defs>
              <path id="sealPath2" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
            </defs>
            <text fill="white" fillOpacity="0.55" style={{ fontSize: "8.5px", fontWeight: 600, letterSpacing: "2.4px" }}>
              <textPath href="#sealPath2" startOffset="0">LUMINAE CLINIC • EST. 2014 • </textPath>
            </text>
          </svg>
          <Sparkles className="w-5 h-5 text-white/70" />
        </div>
      </section>

      {/* ── Stats ribbon — below video, normal flow ── */}
      <div
        className="gs-stats-ribbon border-b border-[#A9B4AC]/20 py-7 grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-6"
        style={{ background: "#F3F4F0" }}
      >
        {stats.map((stat, i) => {
          const Icon = HERO_STAT_ICONS[i % HERO_STAT_ICONS.length];
          return (
            <div key={stat.label} className="gs-stat flex items-center gap-3">
              <Icon className="w-6 h-6 text-[#6E7E73] flex-shrink-0" strokeWidth={1.75} />
              <div>
                <h3 className="text-xl font-bold text-[#1E2925] leading-none">{stat.value}</h3>
                <p className="text-xs text-[#6A7067] font-medium mt-1">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ═══════════════════════════ İKİ DÜNYA ═══════════════════════════ */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-[#4F6359] mb-4">İki Dünya. Bir Platforma.</p>
            <h2 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 600, lineHeight: 1 }}>
              Yolunuzu seçin
            </h2>
          </motion.div>

          <MobileSlider desktopClass="md:grid md:grid-cols-2 md:gap-6" perView={1.08}>
            {/* Clinic card */}
            <motion.div
              onHoverStart={() => setHoveredPath("clinic")}
              onHoverEnd={() => setHoveredPath(null)}
              whileHover={{ scale: 1.02, y: -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="relative rounded-[28px] overflow-hidden cursor-pointer"
              style={{ border: "1px solid rgba(96,119,106,0.2)", boxShadow: "0 4px 32px rgba(0,0,0,0.04)" }}
            >
              {/* Visual area */}
              <div className="relative h-[220px] overflow-hidden"
                style={{ background: "linear-gradient(160deg, #1a0e08 0%, #2d1a0e 50%, #3d2418 100%)" }}>
                <motion.div
                  className="absolute inset-0"
                  animate={{ opacity: hoveredPath === "clinic" ? 1 : 0.5 }}
                  transition={{ duration: 0.4 }}
                  style={{ background: "radial-gradient(ellipse 80% 70% at 70% 40%, rgba(96,119,106,0.22) 0%, transparent 60%)" }}
                />
                <div className="absolute inset-5 border border-white/[0.06] rounded-[16px]" />
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
                    <circle cx="45" cy="45" r="40" stroke="#60776A" strokeWidth="0.5"/>
                    <circle cx="45" cy="45" r="27" stroke="#60776A" strokeWidth="0.5"/>
                    <rect x="39" y="20" width="12" height="50" rx="6" fill="#60776A" fillOpacity="0.4"/>
                    <rect x="20" y="39" width="50" height="12" rx="6" fill="#60776A" fillOpacity="0.4"/>
                  </svg>
                </div>
                <div className="absolute top-5 left-5">
                  <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#60776A]/60">Estetik Klinika</span>
                </div>
                <div className="absolute bottom-5 right-5">
                  <div className="w-10 h-10 rounded-[12px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.15)", border: "1px solid rgba(96,119,106,0.2)" }}>
                    <Stethoscope className="w-5 h-5 text-[#60776A]" />
                  </div>
                </div>
              </div>

              {/* Content area */}
              <div className="p-8" style={{ background: "#F3F4F0" }}>
                <h3 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "32px", fontWeight: 600, lineHeight: 1.1 }}>
                  Estetik Klinika
                </h3>
                <p className="text-slate-500 text-[14px] leading-relaxed mb-6">
                  Zövqlü lüks mühitdə çevrilici estetik müalicələr — ekspert inyeksiyalardan qabaqcıl lazer terapiyalarına qədər.
                </p>
                <ul className="space-y-2.5 mb-7">
                  {["Botoks & Dermal Fillerlər", "Lazer & İşıq Müalicələri", "Dəri Regenerasiyası", "Bədən Konturlaşdırması"].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[13px] text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#60776A] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/clinic" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#4F6359] group">
                  Müalicələrə Bax
                  <motion.span animate={{ x: hoveredPath === "clinic" ? 5 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronRight className="w-4 h-4" />
                  </motion.span>
                </Link>
              </div>
            </motion.div>

            {/* Academy card */}
            <motion.div
              onHoverStart={() => setHoveredPath("academy")}
              onHoverEnd={() => setHoveredPath(null)}
              whileHover={{ scale: 1.02, y: -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="relative rounded-[28px] overflow-hidden cursor-pointer"
              style={{ border: "1px solid rgba(30,41,37,0.18)", boxShadow: "0 4px 32px rgba(0,0,0,0.04)" }}
            >
              {/* Visual area */}
              <div className="relative h-[220px] overflow-hidden"
                style={{ background: "linear-gradient(160deg, #080e1a 0%, #101a2e 50%, #1a2840 100%)" }}>
                <motion.div
                  className="absolute inset-0"
                  animate={{ opacity: hoveredPath === "academy" ? 1 : 0.5 }}
                  transition={{ duration: 0.4 }}
                  style={{ background: "radial-gradient(ellipse 80% 70% at 30% 40%, rgba(30,41,37,0.8) 0%, transparent 60%)" }}
                />
                <div className="absolute inset-5 border border-white/[0.06] rounded-[16px]" />
                <div className="absolute inset-0 flex items-center justify-center opacity-15">
                  <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
                    <circle cx="45" cy="45" r="40" stroke="#60776A" strokeWidth="0.5"/>
                    <circle cx="45" cy="45" r="27" stroke="#60776A" strokeWidth="0.5"/>
                    <path d="M20 50 L45 35 L70 50" stroke="#60776A" strokeWidth="1" fill="none"/>
                    <path d="M30 50 L30 65" stroke="#60776A" strokeWidth="1"/>
                    <path d="M60 50 L60 65" stroke="#60776A" strokeWidth="1"/>
                    <path d="M30 65 L60 65" stroke="#60776A" strokeWidth="1"/>
                    <rect x="38" y="55" width="14" height="10" fill="#60776A" fillOpacity="0.3"/>
                  </svg>
                </div>
                <div className="absolute top-5 left-5">
                  <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#60776A]/60">Tədris Akademiyası</span>
                </div>
                <div className="absolute bottom-5 right-5">
                  <div className="w-10 h-10 rounded-[12px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.15)", border: "1px solid rgba(96,119,106,0.2)" }}>
                    <GraduationCap className="w-5 h-5 text-[#60776A]" />
                  </div>
                </div>
              </div>

              {/* Content area */}
              <div className="p-8" style={{ background: "#F3F4F0" }}>
                <h3 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "32px", fontWeight: 600, lineHeight: 1.1 }}>
                  Tədris Akademiyası
                </h3>
                <p className="text-slate-500 text-[14px] leading-relaxed mb-6">
                  Dünyaca tanınan ekspertlər tərəfindən tədris edilən canlı, praktik proqramlar ilə karyeranızı inkişaf etdirin.
                </p>
                <ul className="space-y-2.5 mb-7">
                  {["İnyeksiya Masterclassları", "Lazer & Cihaz Sertifikatı", "Cəsəd Anatomiyası Təlimi", "Biznes & Marketinq"].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[13px] text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#1E2925" }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/academy" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#1E2925] group">
                  Proqramlara Bax
                  <motion.span animate={{ x: hoveredPath === "academy" ? 5 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronRight className="w-4 h-4" />
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          </MobileSlider>
        </div>
      </section>

      {/* ═══════════════════════════ MÜALİCƏLƏR ════════════════════════════ */}
      <section className="py-28 px-6 bg-section-alt">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-[#4F6359] mb-4">Əsas Müalicələr</p>
              <h2 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, lineHeight: 1 }}>
                Ən məşhur estetik<br />müalicələrimiz
              </h2>
            </motion.div>
            <Link href="/clinic" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#4F6359] hover:text-[#60776A] transition-colors flex-shrink-0">
              Bütün müalicələr <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <MobileSlider desktopClass="md:grid md:grid-cols-3 md:gap-6">
            {featuredServices.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card p-8 flex flex-col"
              >
                <div
                  className="w-12 h-12 rounded-[14px] flex items-center justify-center text-white mb-6 flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 4px 16px rgba(96,119,106,0.3)" }}
                >
                  {SERVICE_ICONS[service.id] ?? <Sparkles className="w-5 h-5" />}
                </div>
                <span className="badge badge-slate text-[11px] mb-3 self-start">{service.category}</span>
                <h3 className="text-[20px] font-bold text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  {service.name}
                </h3>
                <p className="text-[13px] text-slate-500 leading-relaxed mb-6 flex-1">{service.description}</p>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100 mb-5">
                  <div className="flex items-center gap-1.5 text-[12px] text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-[#60776A]" />
                    {service.duration}
                  </div>
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700 ml-auto">
                    <span className="text-[#4F6359]">{service.price}</span>
                  </div>
                </div>
                <Link
                  href="/book"
                  className="w-full flex items-center justify-center py-3 rounded-[12px] text-[13px] font-semibold transition-all duration-200 border-[1.5px] border-[#1E2925] text-[#1E2925] hover:border-[#60776A] hover:text-[#4F6359]"
                >
                  Bu müalicəni rezerv et
                </Link>
              </motion.div>
            ))}
          </MobileSlider>
        </div>
      </section>

      {/* ═══════════════════════════ TƏLİMÇİLƏR ════════════════════════════ */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-[#4F6359] mb-4">Dünya Səviyyəli Fakültə</p>
            <h2 className="text-slate-900 mb-4" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, lineHeight: 1 }}>
              Ən yaxşılardan öyrənin
            </h2>
            <p className="text-[16px] text-slate-500 max-w-[480px] mx-auto">
              Təlimçilərimiz estetik tibb sahəsinin gələcəyini müəyyən edən beynəlxalq miqyasda tanınan liderlərdir.
            </p>
          </motion.div>

          <MobileSlider desktopClass="md:grid md:grid-cols-3 md:gap-6">
            {featuredTrainers.map((trainer, i) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link href={`/trainers/${trainer.id}`} className="card overflow-hidden flex flex-col group" style={{ textDecoration: "none" }}>
                  {/* Portrait area */}
                  <div className="relative h-[200px] overflow-hidden" style={{ background: TRAINER_BG[trainer.id] ?? "linear-gradient(160deg, #0f1a24, #1e2f41)" }}>
                    {TRAINER_PHOTOS[trainer.id] && (
                      <img
                        src={TRAINER_PHOTOS[trainer.id]}
                        alt={trainer.name}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                    )}
                    <div className="absolute inset-0 pointer-events-none"
                      style={{ background: "radial-gradient(ellipse 60% 60% at 70% 30%, rgba(96,119,106,0.16) 0%, transparent 55%)" }} />
                    <div className="absolute inset-5 border border-white/[0.07] rounded-[12px] pointer-events-none" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
                      <svg width="70" height="70" viewBox="0 0 70 70" fill="none">
                        <circle cx="35" cy="35" r="32" stroke="#60776A" strokeWidth="0.5"/>
                        <circle cx="35" cy="35" r="21" stroke="#60776A" strokeWidth="0.5"/>
                        <line x1="35" y1="10" x2="35" y2="60" stroke="#60776A" strokeWidth="0.75"/>
                        <line x1="10" y1="35" x2="60" y2="35" stroke="#60776A" strokeWidth="0.75"/>
                      </svg>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="badge badge-primary text-[10px]">✦ Seçilmiş</span>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 px-5 pb-4 pt-10 pointer-events-none"
                      style={{ background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 100%)" }}>
                      <h3 className="text-white font-semibold text-[14px]">{trainer.name}</h3>
                      <p className="text-white/50 text-[11px]">{trainer.title}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-[13px] text-slate-500 leading-relaxed mb-5 flex-1 line-clamp-3">{trainer.bio}</p>
                    <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-100 mb-5">
                      {[
                        { v: `${trainer.experience}il`, l: "Təcrübə" },
                        { v: `${(trainer.students/1000).toFixed(1)}k`, l: "Tələbə" },
                        { v: `${trainer.rating}★`, l: "Reytinq" },
                      ].map((s, j) => (
                        <div key={s.l} className={`text-center ${j > 0 ? "border-l border-slate-100" : ""}`}>
                          <p className="text-[17px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>{s.v}</p>
                          <p className="text-[10px] text-slate-400">{s.l}</p>
                        </div>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#4F6359] group-hover:text-[#60776A] transition-colors">
                      Profili Gör <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </MobileSlider>
        </div>
      </section>

      {/* ═══════════════════════════ PROQRAMLAR ════════════════════════════ */}
      <section className="py-28 px-6 bg-section-alt">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-[#4F6359] mb-4">Gələcək Proqramlar</p>
              <h2 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, lineHeight: 1 }}>
                Tezliklə başlayan<br />canlı tədris proqramları
              </h2>
            </motion.div>
            <Link href="/academy" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#4F6359] hover:text-[#60776A] transition-colors flex-shrink-0">
              Bütün proqramlar <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <MobileSlider desktopClass="md:flex md:flex-col md:gap-4" perView={1.1}>
            {featuredPrograms.map((program, i) => {
              const pct = Math.round((program.enrolled / program.maxSeats) * 100);
              return (
                <motion.div
                  key={program.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="card-flat p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 hover:shadow-card-hover transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-[14px] flex-shrink-0 flex items-center justify-center text-white"
                    style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 4px 12px rgba(96,119,106,0.3)" }}
                  >
                    <GraduationCap className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <h3 className="text-[15px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>{program.title}</h3>
                      <span className="badge badge-teal text-[10px]">{program.level}</span>
                      {program.certified && <span className="badge badge-primary text-[10px]">Sertifikatlı</span>}
                    </div>
                    <div className="flex items-center gap-4 text-[12px] text-slate-500 mb-3">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3 text-[#60776A]" />{program.trainerName}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-[#60776A]" />{program.duration}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#60776A]" />{program.location}</span>
                    </div>
                    {/* Progress bar */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-[3px] bg-slate-100 rounded-full overflow-hidden" style={{ maxWidth: "180px" }}>
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            background: pct > 80
                              ? "linear-gradient(90deg, #f43f5e, #fb7185)"
                              : "linear-gradient(90deg, #60776A, #60776A)",
                          }}
                        />
                      </div>
                      <span className="text-[11px] text-slate-400">{program.enrolled}/{program.maxSeats} yer</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-3 flex-shrink-0">
                    <div className="flex items-center gap-2 text-[12px] text-slate-400">
                      <Award className="w-3.5 h-3.5 text-[#60776A]" />
                      {program.nextDate}
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="text-[18px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>
                        {program.price.toLocaleString()} AZN
                      </p>
                      <Link
                        href="/enroll"
                        className="px-4 py-2 rounded-[10px] text-[12px] font-bold text-[#FFFFFF] transition-all hover:-translate-y-px"
                        style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 2px 8px rgba(96,119,106,0.3)" }}
                      >
                        Qeydiyyat
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </MobileSlider>
        </div>
      </section>

      {/* ═══════════════════════════ RƏYLƏR ════════════════════════════ */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-[#4F6359] mb-4">Onlar Nə Deyir</p>
            <h2 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, lineHeight: 1 }}>
              Pasiyentlər və mütəxəssislər<br />tərəfindən etibar edilir
            </h2>
          </motion.div>

          <TestimonialsSlider />
        </div>
      </section>

      {/* ═══════════════════════════ CTA ════════════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] overflow-hidden relative"
            style={{ background: "linear-gradient(135deg, #1E2925 0%, #161E1A 100%)" }}
          >
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(96,119,106,0.10) 0%, transparent 65%)", transform: "translate(30%, -30%)" }} />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(96,119,106,0.07) 0%, transparent 65%)", transform: "translate(-30%, 30%)" }} />

            <div className="relative z-10 grid md:grid-cols-2 gap-0 p-10 md:p-16">
              <div className="md:pr-12">
                <span className="badge mb-5" style={{ background: "rgba(96,119,106,0.12)", color: "#60776A", border: "1px solid rgba(96,119,106,0.25)" }}>
                  <Stethoscope className="w-3 h-3" /> Klinika
                </span>
                <h3 className="text-white mb-4" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 600, lineHeight: 1.05 }}>
                  Transformasiyanıza hazırsınız?
                </h3>
                <p className="text-white/65 text-[14px] leading-relaxed mb-8">
                  Ekspert mütəxəssislərimizdən biri ilə konsultasiya rezerv edin və estetik yolculuğunuza bu gün başlayın.
                </p>
                <Link href="/book" className="btn-ghost">
                  Görüş Rezerv Et <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="md:border-l md:pl-12 mt-10 md:mt-0" style={{ borderColor: "rgba(96,119,106,0.18)" }}>
                <span className="badge mb-5" style={{ background: "rgba(96,119,106,0.12)", color: "#60776A", border: "1px solid rgba(96,119,106,0.25)" }}>
                  <GraduationCap className="w-3 h-3" /> Akademiya
                </span>
                <h3 className="text-white mb-4" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 600, lineHeight: 1.05 }}>
                  Klinik praktikanızı yüksəldin
                </h3>
                <p className="text-white/65 text-[14px] leading-relaxed mb-8">
                  Eksklüziv tədris proqramlarımıza qoşulun və dünya səviyyəli estetik praktikanı müəyyən edən texnikaları mənimsəyin.
                </p>
                <Link href="/enroll" className="btn-ghost">
                  Proqramlara Bax <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
