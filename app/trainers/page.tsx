import type { Metadata } from "next";
import Link from "next/link";
import { Award, Globe, GraduationCap, Star, ChevronRight, Sparkles, Users } from "lucide-react";
import { trainers } from "../lib/data";
import { TRAINER_PHOTOS } from "../lib/portraits";
import AnimateOnView from "../components/AnimateOnView";
import StaggerCards from "../components/StaggerCards";

export const metadata: Metadata = {
  title: "Təlimçilərimiz",
  description: "Dünyaca tanınan estetik tibb ekspertlərindən ibarət tədris fakültəmizlə tanış olun.",
};

const PORTRAIT_BG: Record<string, string> = {
  "dr-emma-wilson":   "linear-gradient(160deg, #1e0f2e 0%, #2d1a44 60%, #3a2258 100%)",
  "dr-rafael-costa":  "linear-gradient(160deg, #0a1628 0%, #12243e 60%, #1a3052 100%)",
  "dr-yuki-tanaka":   "linear-gradient(160deg, #2a0a14 0%, #3d1020 60%, #521630 100%)",
  "dr-pierre-dubois": "linear-gradient(160deg, #0a1e1c 0%, #102e2a 60%, #1a3e38 100%)",
};

export default function TrainersPage() {
  return (
    <div style={{ background: "#F3F4F0" }}>

      {/* ─── Hero ─── */}
      <section className="py-24 px-6 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(96,119,106,0.07) 0%, transparent 60%), #F3F4F0" }}>
        <div className="max-w-[1200px] mx-auto">
          <nav className="flex items-center gap-2 mb-10">
            <Link href="/" className="text-[12px] text-slate-400 hover:text-slate-600 transition-colors">Ana Səhifə</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[12px] text-slate-600 font-medium">Təlimçilər</span>
          </nav>

          <AnimateOnView className="max-w-[640px]">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.12)" }}>
                <GraduationCap className="w-4 h-4 text-[#4F6359]" />
              </div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359]">Tədris Fakültəsi</span>
            </div>
            <h1 className="text-slate-900 mb-5"
              style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(52px, 8vw, 88px)", fontWeight: 600, lineHeight: 0.95, letterSpacing: "-0.02em" }}>
              Ən yaxşılardan<br />
              <span className="gradient-text">öyrənin</span>
            </h1>
            <p className="text-[16px] text-slate-500 leading-relaxed mb-8 max-w-[520px]">
              Təlimçilərimiz estetik tibb sahəsinin gələcəyini müəyyən edən beynəlxalq miqyasda tanınan liderlərdir. Hər biri öz sahəsinin zirvəsindədir.
            </p>
            <Link href="/enroll" className="btn-primary">
              Proqrama Qeydiyyat Ol <ChevronRight className="w-4 h-4" />
            </Link>
          </AnimateOnView>
        </div>
      </section>

      {/* ─── Trust bar ─── */}
      <div className="border-y bg-white" style={{ borderColor: "rgba(96,119,106,0.12)" }}>
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-wrap items-center justify-center md:justify-between gap-4">
          {[
            { icon: <Sparkles className="w-4 h-4" />, label: "3.500+ Hazırlanmış Mütəxəssis" },
            { icon: <Globe className="w-4 h-4" />, label: "40+ Ölkədən Məzunlar" },
            { icon: <Award className="w-4 h-4" />, label: "Beynəlxalq Sertifikatlar" },
            { icon: <Star className="w-4 h-4" />, label: "Ortalama 4.9★ Reytinq" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="text-[#60776A]">{item.icon}</span>
              <span className="text-[12px] font-medium text-slate-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Trainers Grid ─── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <StaggerCards className="grid md:grid-cols-2 gap-8" stagger={0.05} y={20} duration={0.55}>
            {trainers.map((trainer) => (
              <div key={trainer.id} className="card overflow-hidden flex flex-col md:flex-row">

                {/* Portrait area */}
                <div className="relative md:w-[280px] h-[280px] md:h-auto flex-shrink-0 overflow-hidden"
                  style={{ background: PORTRAIT_BG[trainer.id] ?? "linear-gradient(160deg, #0f1a24, #1e2f41)" }}>
                  {TRAINER_PHOTOS[trainer.id] && (
                    <img
                      src={TRAINER_PHOTOS[trainer.id]}
                      alt={trainer.name}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  )}
                  <div className="absolute pointer-events-none"
                    style={{ top: "-40px", right: "-40px", width: "220px", height: "220px", background: "radial-gradient(circle, rgba(96,119,106,0.18) 0%, transparent 60%)" }} />
                  <div className="absolute inset-5 border border-white/[0.07] rounded-[12px] pointer-events-none" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.13] pointer-events-none">
                    <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
                      <circle cx="45" cy="45" r="40" stroke="#60776A" strokeWidth="0.5"/>
                      <circle cx="45" cy="45" r="27" stroke="#60776A" strokeWidth="0.5"/>
                      <line x1="45" y1="12" x2="45" y2="78" stroke="#60776A" strokeWidth="0.6"/>
                      <line x1="12" y1="45" x2="78" y2="45" stroke="#60776A" strokeWidth="0.6"/>
                    </svg>
                  </div>
                  {trainer.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="badge badge-primary text-[10px]">✦ Seçilmiş Təlimçi</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 inset-x-0 px-5 pb-5 pt-12 pointer-events-none"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.78) 0%, transparent 100%)" }}>
                    <h3 className="text-white font-semibold text-[16px] leading-tight">{trainer.name}</h3>
                    <p className="text-[#A9B4AC] text-[12px] font-medium mt-0.5">{trainer.title}</p>
                  </div>
                </div>

                {/* Content area */}
                <div className="p-7 flex flex-col flex-1">
                  <p className="text-[12px] text-slate-400 mb-4">{trainer.specialty}</p>

                  <div className="grid grid-cols-4 gap-2 mb-5 py-3.5 rounded-[14px] px-2" style={{ background: "#F3F4F0" }}>
                    {[
                      { value: `${trainer.experience}il`, label: "Təcrübə" },
                      { value: `${(trainer.students / 1000).toFixed(1)}k`, label: "Tələbə" },
                      { value: `${trainer.programs}`, label: "Proqram" },
                      { value: `${trainer.rating}★`, label: "Reytinq" },
                    ].map((stat, i) => (
                      <div key={stat.label} className={`text-center ${i > 0 ? "border-l border-slate-200/60" : ""}`}>
                        <p className="text-[15px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>{stat.value}</p>
                        <p className="text-[9px] text-slate-400">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-[13px] text-slate-500 leading-relaxed mb-5 flex-1 line-clamp-3">{trainer.bio}</p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {trainer.certifications.slice(0, 3).map((cert) => (
                      <span key={cert} className="text-[10px] font-medium px-3 py-1.5 rounded-full"
                        style={{ border: "1px solid rgba(96,119,106,0.35)", color: "#4F6359" }}>
                        {cert}
                      </span>
                    ))}
                    {trainer.certifications.length > 3 && (
                      <span className="text-[10px] font-medium px-3 py-1.5 rounded-full text-slate-500" style={{ background: "#E8EBE5" }}>
                        +{trainer.certifications.length - 3} daha
                      </span>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <Link
                      href={`/trainers/${trainer.id}`}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-[12px] text-[13px] font-bold transition-all hover:-translate-y-px"
                      style={{ background: "linear-gradient(135deg, #60776A, #60776A)", color: "#FFFFFF", boxShadow: "0 4px 16px rgba(96,119,106,0.28)" }}
                    >
                      Profili Gör <ChevronRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/enroll"
                      className="flex-1 flex items-center justify-center py-3 rounded-[12px] text-[13px] font-semibold transition-all text-[#1E2925] border-[1.5px] border-[#1E2925] hover:border-[#60776A] hover:text-[#4F6359]"
                    >
                      Qeydiyyat Ol
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </StaggerCards>
        </div>
      </section>

      {/* ─── Why our trainers ─── */}
      <section className="py-20 px-6 bg-section-alt">
        <div className="max-w-[1200px] mx-auto text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359] mb-4">Niyə Luminae?</p>
          <h2 className="text-slate-900 mb-5" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, lineHeight: 1 }}>
            Fərq yaradan fakültə
          </h2>
          <p className="text-[15px] text-slate-500 max-w-[560px] mx-auto mb-14">
            Hər təlimçimiz klinik üstünlük, bədii baxış açısı və pasiyent təhlükəsizliyinə olan bağlılıqlarına görə seçilir.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Globe className="w-5 h-5 text-[#4F6359]" />, title: "Beynəlxalq Tanınma", desc: "Hər biri öz sahəsinin liderləri kimi dünya səviyyəsində tanınır." },
              { icon: <Sparkles className="w-5 h-5 text-[#4F6359]" />, title: "Klinik Praktika", desc: "Aktiv klinik mütəxəssislər — sizi gündəlik reallıqla təlim edirlər." },
              { icon: <Users className="w-5 h-5 text-[#4F6359]" />, title: "Kiçik Qruplar", desc: "Fərdi diqqət üçün maksimum 12–30 iştirakçı." },
              { icon: <Award className="w-5 h-5 text-[#4F6359]" />, title: "Müalicəli Dəstək", desc: "Tədrimdən sonra mentorluq dəstəyi göstərilir." },
            ].map((item) => (
              <div key={item.title} className="card-flat p-6 text-center">
                <div className="w-11 h-11 rounded-[13px] flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(96,119,106,0.10)", border: "1px solid rgba(96,119,106,0.2)" }}>
                  {item.icon}
                </div>
                <p className="text-[14px] font-bold text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>{item.title}</p>
                <p className="text-[12px] text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="text-slate-900 mb-4" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 600, lineHeight: 1.05 }}>
            Proqramlarımıza qoşulmağa hazırsınız?
          </h2>
          <p className="text-[15px] text-slate-500 mb-8">
            Mövcud proqramları nəzərdən keçirin və karyeranızı dəyişdirən bu eksklüziv təlimə yer ayırdın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/academy" className="btn-primary">Bütün Proqramlar</Link>
            <Link href="/contact" className="btn-secondary">Sual Ver</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
