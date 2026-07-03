import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Calendar, Award, ChevronRight, GraduationCap, Sparkles, Globe, Monitor, Users } from "lucide-react";
import { programs, trainers } from "../lib/data";
import { TRAINER_PHOTOS } from "../lib/portraits";

export const metadata: Metadata = {
  title: "Tədris Akademiyası",
  description: "Peşəkar tədris proqramları ilə estetik tibb karyeranızı inkişaf etdirin.",
};

const trainerMap = Object.fromEntries(trainers.map((t) => [t.id, t]));

const TRAINER_BG: Record<string, string> = {
  "dr-emma-wilson":   "linear-gradient(160deg, #1e0f2e, #3a2258)",
  "dr-rafael-costa":  "linear-gradient(160deg, #0a1628, #1a3052)",
  "dr-yuki-tanaka":   "linear-gradient(160deg, #2a0a14, #521630)",
  "dr-pierre-dubois": "linear-gradient(160deg, #0a1e1c, #1a3e38)",
};

const levelColors: Record<string, string> = {
  "Başlanğıc": "badge-primary",
  "Orta":      "badge-teal",
  "İrəliləmiş":"badge-indigo",
  "Ekspert":   "badge-slate",
};

export default function AcademyPage() {
  return (
    <div style={{ background: "#F3F4F0" }}>

      {/* ─── Hero ─── */}
      <section className="relative py-24 px-6 overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(96,119,106,0.07) 0%, transparent 60%), #F3F4F0" }}>
        <div className="max-w-[1200px] mx-auto">
          <nav className="flex items-center gap-2 mb-10">
            <Link href="/" className="text-[12px] text-slate-400 hover:text-slate-600 transition-colors">Ana Səhifə</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[12px] text-slate-600 font-medium">Akademiya</span>
          </nav>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.12)" }}>
                  <GraduationCap className="w-4 h-4 text-[#4F6359]" />
                </div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359]">Tədris Akademiyası</span>
              </div>
              <h1 className="text-slate-900 mb-5"
                style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(48px, 7vw, 80px)", fontWeight: 600, lineHeight: 0.95, letterSpacing: "-0.02em" }}>
                Karyeranızı<br />
                <span className="gradient-text">yeni səviyyəyə</span><br />
                çıxarın
              </h1>
              <p className="text-[16px] text-slate-500 leading-relaxed mb-8">
                Dünyada ən çox axtarılan estetik mütəxəssisləri yetişdirən canlı, praktik tədris proqramlarına qoşulun.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/enroll" className="btn-primary">
                  İndi Qeydiyyat Ol <ChevronRight className="w-4 h-4" />
                </Link>
                <Link href="/trainers" className="btn-secondary">Təlimçilərə Bax</Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "3.500+", label: "Hazırlanmış Mütəxəssis", icon: <Sparkles className="w-5 h-5 text-[#4F6359]" /> },
                { value: "40+",    label: "Ölkədən Məzunlar",       icon: <Globe className="w-5 h-5 text-[#4F6359]" /> },
                { value: "98%",    label: "Məmnunluq Nisbəti",      icon: <Award className="w-5 h-5 text-[#4F6359]" /> },
                { value: "4.9★",   label: "Ortalama Kurs Reytinqi", icon: <GraduationCap className="w-5 h-5 text-[#4F6359]" /> },
              ].map((stat) => (
                <div key={stat.label} className="card-flat p-6 text-center">
                  <div className="w-11 h-11 rounded-[13px] flex items-center justify-center mx-auto mb-3"
                    style={{ background: "rgba(96,119,106,0.10)", border: "1px solid rgba(96,119,106,0.2)" }}>
                    {stat.icon}
                  </div>
                  <p className="text-[26px] font-bold text-slate-900 mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>{stat.value}</p>
                  <p className="text-[12px] text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Programs ─── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359] mb-3">Gələcək Proqramlar</p>
            <h2 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, lineHeight: 1.0 }}>
              Bütün tədris proqramları
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {programs.map((program) => {
              const trainer = trainerMap[program.trainerId];
              const seatsLeft = program.maxSeats - program.enrolled;
              const pct = Math.round((program.enrolled / program.maxSeats) * 100);
              const urgent = pct > 80;

              return (
                <div key={program.id} className="card overflow-hidden flex flex-col">
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-[14px] flex items-center justify-center text-white shrink-0"
                        style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 4px 16px rgba(96,119,106,0.3)" }}>
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap gap-2 mb-2">
                          <span className={`badge text-[10px] ${levelColors[program.level] ?? "badge-slate"}`}>{program.level}</span>
                          <span className="badge badge-slate text-[10px]">{program.format}</span>
                          {program.certified && <span className="badge badge-teal text-[10px]">Sertifikatlı</span>}
                        </div>
                        <h3 className="text-[19px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>
                          {program.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-[13px] text-slate-500 leading-relaxed mb-5 flex-1">{program.description}</p>

                    {/* Course data with icons */}
                    <div className="grid grid-cols-3 gap-2 mb-5">
                      <div className="flex flex-col items-center text-center p-3 rounded-[12px]" style={{ background: "#F3F4F0" }}>
                        <Clock className="w-4 h-4 text-[#60776A] mb-1.5" />
                        <p className="text-[11px] font-semibold text-slate-700">{program.duration}</p>
                      </div>
                      <div className="flex flex-col items-center text-center p-3 rounded-[12px]" style={{ background: "#F3F4F0" }}>
                        <MapPin className="w-4 h-4 text-[#60776A] mb-1.5" />
                        <p className="text-[11px] font-semibold text-slate-700">{program.location}</p>
                      </div>
                      <div className="flex flex-col items-center text-center p-3 rounded-[12px]" style={{ background: "#F3F4F0" }}>
                        <Calendar className="w-4 h-4 text-[#60776A] mb-1.5" />
                        <p className="text-[11px] font-semibold text-slate-700">{program.nextDate}</p>
                      </div>
                    </div>

                    {/* Trainer mini-card */}
                    {trainer && (
                      <div className="flex items-center gap-3 mb-5 p-3 rounded-[12px]" style={{ background: "rgba(30,41,37,0.03)", border: "1px solid rgba(30,41,37,0.08)" }}>
                        <div className="relative w-9 h-11 rounded-[9px] overflow-hidden shrink-0" style={{ background: TRAINER_BG[trainer.id] ?? "linear-gradient(160deg, #0f1a24, #1e2f41)" }}>
                          {TRAINER_PHOTOS[trainer.id] && (
                            <img src={TRAINER_PHOTOS[trainer.id]} alt={trainer.name} className="absolute inset-0 w-full h-full object-cover object-top" />
                          )}
                        </div>
                        <div>
                          <p className="text-[12px] font-semibold text-slate-900">{trainer.name}</p>
                          <p className="text-[11px] text-slate-400">{trainer.title}</p>
                        </div>
                      </div>
                    )}

                    {/* Gold progress bar */}
                    <div className="mb-5">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-[12px] text-slate-500">{program.enrolled}/{program.maxSeats} yer dolu</p>
                        <p className="text-[12px] font-semibold" style={{ color: urgent ? "#dc2626" : "#4F6359" }}>
                          {seatsLeft} yer qalıb
                        </p>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all"
                          style={{ width: `${pct}%`, background: urgent ? "linear-gradient(90deg, #f43f5e, #fb7185)" : "linear-gradient(90deg, #60776A, #60776A)" }} />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <p className="text-[22px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>
                        {program.price.toLocaleString()} AZN
                      </p>
                      <Link href="/enroll"
                        className="flex items-center gap-1.5 px-6 py-2.5 rounded-[12px] text-[13px] font-bold transition-all hover:-translate-y-px"
                        style={{ background: "linear-gradient(135deg, #60776A, #60776A)", color: "#FFFFFF", boxShadow: "0 4px 16px rgba(96,119,106,0.28)" }}>
                        Qeydiyyat Ol <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Format types ─── */}
      <section className="py-20 px-6 bg-section-alt">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359] mb-3">Tədris Formatları</p>
            <h2 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, lineHeight: 1.0 }}>
              Öyrənmənin sizə uyğun yolu
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <Users className="w-5 h-5 text-[#4F6359]" />, title: "Üz-üzə", badge: "Tövsiyə Edilir", desc: "London klinikamızda tam immersiv, əllə praktik seans. Bilavasitə rəhbərlik üçün ən yaxşı seçim." },
              { icon: <Sparkles className="w-5 h-5 text-[#4F6359]" />, title: "Hibrid", badge: "Çevik", desc: "Onlayn nəzəriyyəni praktik üz-üzə seanslarla birləşdirin. Uzaqdakı iştirakçılar üçün ideal." },
              { icon: <Monitor className="w-5 h-5 text-[#4F6359]" />, title: "Canlı Online", badge: "Qlobal Giriş", desc: "Hər yerdən real vaxtda seans. İnteraktiv, canlı yayım — sertifikat verilir." },
            ].map((item) => (
              <div key={item.title} className="card-flat p-7">
                <div className="w-12 h-12 rounded-[14px] flex items-center justify-center mb-5"
                  style={{ background: "rgba(96,119,106,0.10)", border: "1px solid rgba(96,119,106,0.2)" }}>
                  {item.icon}
                </div>
                <span className="badge badge-primary text-[11px] mb-3">{item.badge}</span>
                <h3 className="text-[18px] font-bold text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>{item.title}</h3>
                <p className="text-[13px] text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
