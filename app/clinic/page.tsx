import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles, Droplets, Zap, FlaskConical, Layers, Activity,
  Clock, ChevronRight, ShieldCheck, Stethoscope, BadgeCheck, HeartPulse,
} from "lucide-react";
import { services } from "../lib/data";

export const metadata: Metadata = {
  title: "Estetik Müalicələr",
  description: "Botoks, dermal fillerlər, lazer yeniləmə və bədən konturlaşdırması da daxil olmaqla premium estetik müalicələrin tam spektrini kəşf edin.",
};

const categories = ["Hamısı", "İnyeksiyalar", "Lazer", "Regenerativ", "Dəri Bakımı", "Cərrahiyyəsiz", "Bədən", "Dəri Gərginləşdirməsi"];

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "botox":             <Sparkles className="w-6 h-6" />,
  "fillers":           <Droplets className="w-6 h-6" />,
  "laser-resurfacing": <Zap className="w-6 h-6" />,
  "prp-therapy":       <FlaskConical className="w-6 h-6" />,
  "chemical-peel":     <Layers className="w-6 h-6" />,
  "microneedling":     <Activity className="w-6 h-6" />,
  "hifu":              <Zap className="w-6 h-6" />,
  "body-contouring":   <Activity className="w-6 h-6" />,
};

export default function ClinicPage() {
  return (
    <div style={{ background: "#F3F4F0" }}>

      {/* ─── Hero ─── */}
      <section className="relative py-24 px-6 overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(96,119,106,0.08) 0%, transparent 60%), #F3F4F0" }}>
        <div className="max-w-[1200px] mx-auto">
          <nav className="flex items-center gap-2 mb-10">
            <Link href="/" className="text-[12px] text-slate-400 hover:text-slate-600 transition-colors">Ana Səhifə</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[12px] text-slate-600 font-medium">Klinika</span>
          </nav>
          <div className="max-w-[640px]">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.12)" }}>
                <Stethoscope className="w-4 h-4 text-[#4F6359]" />
              </div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359]">Estetik Klinika</span>
            </div>
            <h1 className="text-slate-900 mb-5"
              style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(52px, 8vw, 88px)", fontWeight: 600, lineHeight: 0.95, letterSpacing: "-0.02em" }}>
              Premium estetik<br />
              <span className="gradient-text">müalicələr</span>
            </h1>
            <p className="text-[16px] text-slate-500 leading-relaxed mb-8 max-w-[500px]">
              Zövqlü lüks mühitdə sertifikatlı mütəxəssislər tərəfindən həyata keçirilən tibbi dərəcəli estetik prosedurlar.
            </p>
            <Link href="/book" className="btn-primary">
              Konsultasiya Rezerv Et <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #60776A, transparent)" }} />
      </section>

      {/* ─── Trust bar ─── */}
      <div className="border-y bg-white" style={{ borderColor: "rgba(96,119,106,0.12)" }}>
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-wrap items-center justify-center md:justify-between gap-4">
          {[
            { icon: <ShieldCheck className="w-4 h-4" />, label: "CQC Tənzimlənən Klinika" },
            { icon: <BadgeCheck className="w-4 h-4" />, label: "GMC Qeydiyyatlı Həkimlər" },
            { icon: <HeartPulse className="w-4 h-4" />, label: "Tibbi Dərəcəli Avadanlıq" },
            { icon: <Stethoscope className="w-4 h-4" />, label: "Sığorta Təsdiqli" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="text-[#60776A]">{item.icon}</span>
              <span className="text-[12px] font-medium text-slate-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Services ─── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat, i) => (
              <button
                key={cat}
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
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((service) => (
              <div key={service.id} className="card p-7 flex flex-col">
                <div className="w-[52px] h-[52px] rounded-[16px] flex items-center justify-center text-white mb-5"
                  style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 4px 16px rgba(96,119,106,0.3)" }}>
                  {SERVICE_ICONS[service.id] ?? <Sparkles className="w-6 h-6" />}
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="badge badge-slate text-[11px]">{service.category}</span>
                  {service.popular && <span className="badge badge-primary text-[11px]">Məşhur</span>}
                </div>
                <h3 className="text-[17px] font-bold text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  {service.name}
                </h3>
                <p className="text-[13px] text-slate-500 leading-relaxed flex-1 mb-5">{service.description}</p>
                <div className="p-4 rounded-[14px] mb-5" style={{ background: "#F3F4F0" }}>
                  <p className="text-[12px] text-slate-500 leading-relaxed">{service.details}</p>
                </div>
                <div className="flex items-center justify-between py-3 border-t border-slate-100 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#60776A]" />
                    <p className="text-[12px] font-semibold text-slate-700">{service.duration}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 mb-0.5">Başlanğıc qiymət</p>
                    <p className="text-[15px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>{service.price}</p>
                  </div>
                </div>
                <Link href="/book"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-[12px] text-[13px] font-bold transition-all hover:-translate-y-px"
                  style={{ background: "linear-gradient(135deg, #60776A, #60776A)", color: "#FFFFFF", boxShadow: "0 4px 16px rgba(96,119,106,0.28)" }}>
                  Görüş Rezerv Et <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Process ─── */}
      <section className="py-20 px-6 bg-section-alt">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359] mb-3">Prosedurumuz</p>
            <h2 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, lineHeight: 1.0 }}>
              Sizinlə olan yolculuğumuz
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Konsultasiya", desc: "Mütəxəssislərimizdən biri ilə hərtərəfli tibbi qiymətləndirmə və məqsədlər müzakirəsi." },
              { step: "02", title: "Müalicə Planı", desc: "Unikal anatomiyaya və istənilən nəticəyə əsaslanan fərdi müalicə planı." },
              { step: "03", title: "Müalicə", desc: "Son texnologiya müalicə otaqlarımızda dəqiqliklə həyata keçirilən prosedur." },
              { step: "04", title: "Müalicə Sonrası", desc: "Optimal və uzunmüddətli nəticələri təmin etmək üçün xüsusi müalicə sonrası dəstək." },
            ].map((item) => (
              <div key={item.step} className="card-flat p-7">
                <p className="mb-4 gradient-text" style={{ fontFamily: "var(--font-montserrat)", fontSize: "52px", fontWeight: 600, lineHeight: 1 }}>
                  {item.step}
                </p>
                <h3 className="text-[17px] font-bold text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  {item.title}
                </h3>
                <p className="text-[13px] text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[700px] mx-auto text-center">
          <h2 className="text-slate-900 mb-4" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(32px, 4.5vw, 48px)", fontWeight: 600, lineHeight: 1.05 }}>
            Başlamağa hazırsınız?
          </h2>
          <p className="text-[15px] text-slate-500 mb-8">
            Ekspert mütəxəssislərimizdən biri ilə pulsuz konsultasiya rezerv edin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="btn-primary">Görüş Rezerv Et</Link>
            <Link href="/doctors" className="btn-secondary">Həkimlərimizlə Tanış Ol</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
