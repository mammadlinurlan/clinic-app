import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Star, Award, ChevronRight, Stethoscope } from "lucide-react";
import { doctors } from "../lib/data";
import { DOCTOR_PHOTOS } from "../lib/portraits";
import AnimateOnView from "../components/AnimateOnView";
import StaggerCards from "../components/StaggerCards";

export const metadata: Metadata = {
  title: "Həkimlərimiz",
  description: "Sertifikatlı estetik həkimlər və mütəxəssislərimizlə tanış olun.",
};

const PORTRAIT_BG: Record<string, string> = {
  "dr-sarah-chen":   "linear-gradient(160deg, #2a0a14 0%, #3d1020 60%, #521630 100%)",
  "dr-james-walker": "linear-gradient(160deg, #0a1628 0%, #12243e 60%, #1a3052 100%)",
  "dr-amara-osei":   "linear-gradient(160deg, #0a1e1c 0%, #102e2a 60%, #1a3e38 100%)",
  "dr-elena-russo":  "linear-gradient(160deg, #1e0f2e 0%, #2d1a44 60%, #3a2258 100%)",
  "dr-marcus-lee":   "linear-gradient(160deg, #2e1f0d 0%, #3d2a10 60%, #523815 100%)",
  "dr-nina-patel":   "linear-gradient(160deg, #0f1030 0%, #1a1c4a 60%, #232660 100%)",
};

const FILTERS = ["Hamısı", "Estetik Tibb", "Lazer Tibbi", "Regenerativ Tibb", "Üz Estetikası", "Bədən Estetikası", "Dermatoloji"];

export default function DoctorsPage() {
  return (
    <div style={{ background: "#F3F4F0" }}>

      {/* ─── Hero ─── */}
      <section className="py-24 px-6 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(96,119,106,0.07) 0%, transparent 60%), #F3F4F0" }}>
        <div className="max-w-[1200px] mx-auto">
          <nav className="flex items-center gap-2 mb-10">
            <Link href="/" className="text-[12px] text-slate-400 hover:text-slate-600 transition-colors">Ana Səhifə</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[12px] text-slate-600 font-medium">Həkimlər</span>
          </nav>

          <AnimateOnView className="max-w-[640px]">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.12)" }}>
                <Stethoscope className="w-4 h-4 text-[#4F6359]" />
              </div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359]">Tibbi Komandamız</span>
            </div>
            <h1 className="text-slate-900 mb-5"
              style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(52px, 8vw, 88px)", fontWeight: 600, lineHeight: 0.95, letterSpacing: "-0.02em" }}>
              Ekspert<br />
              <span className="gradient-text">mütəxəssislərimiz</span>
            </h1>
            <p className="text-[16px] text-slate-500 leading-relaxed max-w-[520px]">
              Klinik komandamızın hər üzvü sertifikatlı mütəxəssis olub dərin ixtisas və təbii, əla nəticələr əldə etməyə olan həvəslə seçilmişdir.
            </p>
          </AnimateOnView>
        </div>
      </section>

      {/* ─── Filter Pills ─── */}
      <div className="sticky top-[72px] z-30 border-y" style={{ background: "rgba(243,244,240,0.92)", backdropFilter: "blur(20px)", borderColor: "rgba(96,119,106,0.12)" }}>
        <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex flex-wrap gap-2">
          {FILTERS.map((s, i) => (
            <button
              key={s}
              className="px-4 py-2 rounded-[10px] text-[12px] font-semibold transition-all"
              style={i === 0 ? {
                background: "linear-gradient(135deg, #60776A, #60776A)",
                color: "#FFFFFF",
                boxShadow: "0 2px 8px rgba(96,119,106,0.28)",
              } : {
                background: "white",
                color: "#475569",
                border: "1px solid #DDE3DC",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Doctor Grid ─── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <StaggerCards className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.04} y={20} duration={0.55}>
            {doctors.map((doctor) => (
              <div key={doctor.id} className="card overflow-hidden flex flex-col">

                {/* Portrait area */}
                <div className="relative h-[240px] overflow-hidden"
                  style={{ background: PORTRAIT_BG[doctor.id] ?? "linear-gradient(160deg, #0f1a24 0%, #1e2f41 100%)" }}>
                  {DOCTOR_PHOTOS[doctor.id] && (
                    <img
                      src={DOCTOR_PHOTOS[doctor.id]}
                      alt={doctor.name}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  )}
                  {/* Gold atmospheric glow */}
                  <div className="absolute pointer-events-none"
                    style={{ top: "-40px", right: "-40px", width: "220px", height: "220px", background: "radial-gradient(circle, rgba(96,119,106,0.18) 0%, transparent 60%)" }} />
                  {/* Decorative frame */}
                  <div className="absolute inset-5 border border-white/[0.07] rounded-[12px] pointer-events-none" />
                  {/* Medical motif */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.13] pointer-events-none">
                    <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
                      <circle cx="44" cy="44" r="40" stroke="#60776A" strokeWidth="0.5"/>
                      <circle cx="44" cy="44" r="28" stroke="#60776A" strokeWidth="0.5"/>
                      <rect x="38" y="18" width="8" height="52" rx="4" fill="#60776A" fillOpacity="0.5"/>
                      <rect x="18" y="38" width="52" height="8" rx="4" fill="#60776A" fillOpacity="0.5"/>
                    </svg>
                  </div>

                  {/* Availability badge */}
                  <div className="absolute top-4 right-4">
                    <div
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-semibold"
                      style={{
                        background: doctor.available ? "rgba(52,211,153,0.12)" : "rgba(248,113,113,0.12)",
                        border: `1px solid ${doctor.available ? "rgba(52,211,153,0.3)" : "rgba(248,113,113,0.3)"}`,
                        color: doctor.available ? "#34d399" : "#f87171",
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${doctor.available ? "animate-pulse" : ""}`}
                        style={{ background: doctor.available ? "#34d399" : "#f87171" }}
                      />
                      {doctor.available ? "Pasiyent qəbul edir" : "Yalnız gözləmə"}
                    </div>
                  </div>

                  {/* Bottom glass name overlay */}
                  <div className="absolute bottom-0 inset-x-0 px-5 pb-5 pt-12 pointer-events-none"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 100%)" }}>
                    <h3 className="text-white font-semibold text-[15px] leading-tight">{doctor.name}</h3>
                    <p className="text-white/55 text-[11px]">{doctor.specialty}</p>
                  </div>
                </div>

                {/* Card content */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[12px] text-slate-500 mb-4">{doctor.subspecialty}</p>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-3 mb-5 py-3.5 rounded-[14px] px-3" style={{ background: "#F3F4F0" }}>
                    <div className="text-center">
                      <p className="text-[16px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>{doctor.experience}il</p>
                      <p className="text-[10px] text-slate-400">Təcrübə</p>
                    </div>
                    <div className="text-center border-x border-slate-200/60">
                      <p className="text-[16px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>{doctor.rating}★</p>
                      <p className="text-[10px] text-slate-400">Reytinq</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[16px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>{doctor.reviews}</p>
                      <p className="text-[10px] text-slate-400">Rəy</p>
                    </div>
                  </div>

                  <p className="text-[12px] text-slate-500 leading-relaxed mb-5 flex-1 line-clamp-3">{doctor.bio}</p>

                  {/* Specialty pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {doctor.treatments.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-medium px-3 py-1.5 rounded-full"
                        style={{ background: "transparent", border: "1px solid rgba(96,119,106,0.35)", color: "#4F6359" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Booking button */}
                  <Link
                    href="/book"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[14px] text-[13px] font-bold transition-all hover:-translate-y-px"
                    style={{ background: "linear-gradient(135deg, #60776A, #60776A)", color: "#FFFFFF", boxShadow: "0 4px 16px rgba(96,119,106,0.28)" }}
                  >
                    {doctor.name.split(" ")[1]} ilə görüş rezerv et
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </StaggerCards>
        </div>
      </section>

      {/* ─── Standards section ─── */}
      <section className="py-20 px-6 bg-section-alt">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359] mb-4">Standartlarımız</p>
              <h2 className="text-slate-900 mb-5"
                style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, lineHeight: 1.05 }}>
                Estetik tibbdə<br />ən yüksək standartlar
              </h2>
              <p className="text-[14px] text-slate-500 leading-relaxed mb-10">
                Luminae-dəki hər mütəxəssis klinik üstünlüyü, bədii baxış açısı və pasiyent təhlükəsizliyinə olan bağlılığı nəzərə alınaraq seçilir.
              </p>
              <div className="space-y-5">
                {[
                  { icon: <Award className="w-4 h-4 text-[#4F6359]" />, title: "Sertifikatlı", desc: "Estetik ixtisas sertifikatları olan GMC qeydiyyatlı həkimlər" },
                  { icon: <Star className="w-4 h-4 text-[#4F6359]" />, title: "Davamlı Təlim", desc: "Beynəlxalq konfrans və masterclasslarda mütəmadi inkişaf" },
                  { icon: <Clock className="w-4 h-4 text-[#4F6359]" />, title: "Peer Nəzərdən Keçirilmiş", desc: "Pasiyent nəticələri aylıq klinik idarəetmə şurası tərəfindən nəzərdən keçirilir" },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-9 h-9 rounded-[10px] flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(96,119,106,0.10)", border: "1px solid rgba(96,119,106,0.2)" }}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-slate-900 mb-0.5">{item.title}</p>
                      <p className="text-[12px] text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "6", label: "Mütəxəssis Həkim", sub: "klinik komandamızda" },
                { value: "45+", label: "Müalicə Növü", sub: "bütün ixtisaslarda" },
                { value: "4.9★", label: "Ortalama Reytinq", sub: "1.500+ rəydən" },
                { value: "10 il", label: "Klinik Mükəmməllik", sub: "xidmət göstərilir" },
              ].map((stat) => (
                <div key={stat.label} className="card-flat p-6 text-center">
                  <p className="text-[28px] font-bold text-slate-900 mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>{stat.value}</p>
                  <p className="text-[12px] font-semibold text-slate-700">{stat.label}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
