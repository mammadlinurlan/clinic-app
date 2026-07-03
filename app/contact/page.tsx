"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check, Send, MapPin, Phone, Mail, Clock, ChevronRight,
  Stethoscope, GraduationCap, CalendarCheck, FileText, ShieldCheck, Users, HeartPulse,
} from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  enquiryType: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", subject: "", message: "", enquiryType: "clinic",
  });
  const [sent, setSent] = useState(false);

  function handleSend() {
    if (form.name && form.email && form.message) {
      setSent(true);
    }
  }

  return (
    <div style={{ background: "#F3F4F0" }}>

      {/* ─── Hero ─── */}
      <section className="py-24 px-6 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(96,119,106,0.07) 0%, transparent 60%), #F3F4F0" }}>
        <div className="max-w-[1200px] mx-auto">
          <nav className="flex items-center gap-2 mb-10">
            <Link href="/" className="text-[12px] text-slate-400 hover:text-slate-600 transition-colors">Ana Səhifə</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[12px] text-slate-600 font-medium">Əlaqə</span>
          </nav>
          <div className="max-w-[560px]">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.12)" }}>
                <Mail className="w-4 h-4 text-[#4F6359]" />
              </div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359]">Bizimlə Əlaqə</span>
            </div>
            <h1 className="text-slate-900 mb-5"
              style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(48px, 7vw, 80px)", fontWeight: 600, lineHeight: 0.95, letterSpacing: "-0.02em" }}>
              Sizdən eşitmək<br />
              <span className="gradient-text">istərdik</span>
            </h1>
            <p className="text-[16px] text-slate-500 leading-relaxed">
              İstər klinika görüşü, istərsə də akademiya proqramı haqqında soruşmaq istəsəniz — komandamız sizə kömək etməyə hazırdır.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-[1fr_420px] gap-12">

            {/* ─── Form ─── */}
            <div>
              {sent ? (
                <div className="card p-10 text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-[#FFFFFF] mx-auto mb-5"
                    style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 8px 28px rgba(96,119,106,0.4)" }}>
                    <Check className="w-8 h-8" strokeWidth={2.5} />
                  </div>
                  <h2 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "30px", fontWeight: 600 }}>
                    Mesaj Göndərildi!
                  </h2>
                  <p className="text-[15px] text-slate-500 mb-6">
                    Təşəkkürlər, <strong>{form.name}</strong>. 24 saat ərzində <strong>{form.email}</strong> ünvanı ilə sizə cavab verəcəyik.
                  </p>
                  <button onClick={() => setSent(false)} className="btn-secondary">Başqa Mesaj Göndər</button>
                </div>
              ) : (
                <div className="card p-8">
                  <h2 className="text-slate-900 mb-6" style={{ fontFamily: "var(--font-montserrat)", fontSize: "28px", fontWeight: 600 }}>
                    Bizə mesaj göndərin
                  </h2>

                  {/* Enquiry toggle */}
                  <div className="flex gap-2 p-1 rounded-[14px] mb-6" style={{ background: "#F3F4F0" }}>
                    {[
                      { key: "clinic", label: "Klinika Sorğusu", icon: <Stethoscope className="w-4 h-4" /> },
                      { key: "academy", label: "Akademiya Sorğusu", icon: <GraduationCap className="w-4 h-4" /> },
                    ].map((type) => {
                      const active = form.enquiryType === type.key;
                      return (
                        <button
                          key={type.key}
                          onClick={() => setForm((f) => ({ ...f, enquiryType: type.key }))}
                          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-[11px] text-[13px] font-semibold transition-all duration-200"
                          style={active ? {
                            background: "linear-gradient(135deg, #60776A, #60776A)",
                            color: "#FFFFFF",
                            boxShadow: "0 2px 8px rgba(96,119,106,0.28)",
                          } : { background: "transparent", color: "#64748b" }}
                        >
                          {type.icon}{type.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Ad Soyad</label>
                      <input className="input-field" placeholder="Aysel Məmmədova" value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">E-poçt ünvanı</label>
                      <input className="input-field" type="email" placeholder="aysel@example.com" value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Telefon (isteğe bağlı)</label>
                      <input className="input-field" type="tel" placeholder="+994 50 000 00 00" value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Mövzu</label>
                      <input className="input-field" placeholder="Sizə necə kömək edə bilərik?" value={form.subject}
                        onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} />
                    </div>
                  </div>
                  <div className="mb-7">
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Mesaj</label>
                    <textarea className="input-field" rows={5}
                      placeholder={form.enquiryType === "clinic"
                        ? "Estetik məqsədləriniz və müalicələrimiz haqqında suallarınızı bizimlə paylaşın..."
                        : "Təlim məqsədləriniz, klinik təcrübəniz və ya proqramlarımız haqqında suallarınızı yazın..."}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
                  </div>

                  <button onClick={handleSend} disabled={!form.name || !form.email || !form.message}
                    className="btn-primary w-full justify-center" style={{ opacity: form.name && form.email && form.message ? 1 : 0.5 }}>
                    Mesaj Göndər <Send className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* ─── Info sidebar ─── */}
            <div className="space-y-5">
              {/* Clinic location */}
              <div className="card p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-[11px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.10)", border: "1px solid rgba(96,119,106,0.2)" }}>
                    <Stethoscope className="w-4 h-4 text-[#4F6359]" />
                  </div>
                  <h3 className="text-[16px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>Klinika</h3>
                </div>

                {/* Map — midnight tone */}
                <div className="rounded-[16px] h-[180px] mb-5 flex items-center justify-center relative overflow-hidden"
                  style={{ background: "linear-gradient(160deg, #1E2925 0%, #1a2840 100%)" }}>
                  <div className="absolute inset-0 opacity-[0.12]">
                    <svg width="100%" height="100%" viewBox="0 0 400 180">
                      <defs>
                        <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
                          <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#60776A" strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect width="400" height="180" fill="url(#grid)" />
                      <rect x="80" y="30" width="120" height="6" rx="3" fill="#60776A" opacity="0.4" />
                      <rect x="50" y="60" width="80" height="6" rx="3" fill="#60776A" opacity="0.3" />
                      <rect x="160" y="90" width="160" height="6" rx="3" fill="#60776A" opacity="0.3" />
                      <rect x="200" y="120" width="100" height="6" rx="3" fill="#60776A" opacity="0.2" />
                    </svg>
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#FFFFFF] mx-auto mb-2"
                      style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 4px 14px rgba(96,119,106,0.5)" }}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <p className="text-[13px] font-semibold text-white">12 Harley Street</p>
                    <p className="text-[11px] text-white/50">London W1G 9PG</p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {[
                    { icon: <MapPin className="w-4 h-4 text-[#60776A]" />, label: "Ünvan", value: "12 Harley Street, London W1G 9PG" },
                    { icon: <Phone className="w-4 h-4 text-[#60776A]" />, label: "Telefon", value: "+44 20 7946 0958" },
                    { icon: <Mail className="w-4 h-4 text-[#60776A]" />, label: "E-poçt", value: "klinika@luminae.co" },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-3">
                      <span className="mt-0.5">{item.icon}</span>
                      <div>
                        <p className="text-[11px] text-slate-400">{item.label}</p>
                        <p className="text-[13px] font-medium text-slate-700">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Working hours */}
              <div className="card p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-[11px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.10)", border: "1px solid rgba(96,119,106,0.2)" }}>
                    <Clock className="w-4 h-4 text-[#4F6359]" />
                  </div>
                  <h3 className="text-[16px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>İş Saatları</h3>
                </div>
                <div className="space-y-2.5">
                  {[
                    { days: "Bazar ertəsi – Cümə", hours: "09:00 – 19:00", open: true },
                    { days: "Şənbə", hours: "10:00 – 17:00", open: true },
                    { days: "Bazar", hours: "Bağlıdır", open: false },
                  ].map((row) => (
                    <div key={row.days} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <span className="text-[13px] text-slate-600">{row.days}</span>
                      <span className="text-[13px] font-semibold" style={{ color: row.open ? "#4F6359" : "#94a3b8" }}>{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Academy enquiries */}
              <div className="card p-7" style={{ background: "linear-gradient(135deg, rgba(96,119,106,0.05), rgba(96,119,106,0.05))" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-[11px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.12)", border: "1px solid rgba(96,119,106,0.22)" }}>
                    <GraduationCap className="w-4 h-4 text-[#4F6359]" />
                  </div>
                  <h3 className="text-[16px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>Akademiya</h3>
                </div>
                <p className="text-[13px] text-slate-500 mb-4">
                  Tədris proqramı sorğuları, qrup rezervasiyaları və ya korporativ təlim üçün:
                </p>
                <div className="space-y-2.5">
                  {[
                    { icon: <Mail className="w-4 h-4 text-[#60776A]" />, value: "akademiya@luminae.co" },
                    { icon: <Phone className="w-4 h-4 text-[#60776A]" />, value: "+44 20 7946 0960" },
                  ].map((item) => (
                    <div key={item.value} className="flex items-center gap-2.5">
                      {item.icon}
                      <span className="text-[13px] font-medium text-slate-700">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ quick links ─── */}
      <section className="py-16 px-6 bg-section-alt">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-slate-900 mb-10 text-center" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 600 }}>
            Ümumi sorğular
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: <CalendarCheck className="w-5 h-5 text-[#4F6359]" />, title: "Görüş rezerv etmək", desc: "Onlayn rezervasiya sistemimizlə dəqiqələr içində uyğunluğu yoxlayın və rezerv edin.", href: "/book" },
              { icon: <GraduationCap className="w-5 h-5 text-[#4F6359]" />, title: "Proqrama qeydiyyat", desc: "Tədris proqramlarımıza baxın və yerinizi qorumaq üçün müraciət edin.", href: "/enroll" },
              { icon: <Stethoscope className="w-5 h-5 text-[#4F6359]" />, title: "Müalicə uyğunluğu", desc: "Mütəxəssislərimiz pulsuz müalicə öncəsi konsultasiya təklif edir.", href: "/book" },
              { icon: <FileText className="w-5 h-5 text-[#4F6359]" />, title: "Ləğv siyasəti", desc: "Klinika görüşləri 48 saat öncədən yenidən planlaşdırıla bilər.", href: "/contact" },
              { icon: <Users className="w-5 h-5 text-[#4F6359]" />, title: "Qrup təlim rezervasiyaları", desc: "Qrup və ya korporativ təlimlə maraqlanırsınız? Akademiya komandamızla əlaqə saxlayın.", href: "/contact" },
              { icon: <HeartPulse className="w-5 h-5 text-[#4F6359]" />, title: "Müalicə sonrası dəstək", desc: "Bütün müalicələr müalicə sonrası dəstək və izləmə görüşlərini əhatə edir.", href: "/clinic" },
            ].map((item) => (
              <Link key={item.title} href={item.href} className="card p-6 flex gap-4 group">
                <div className="w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0"
                  style={{ background: "rgba(96,119,106,0.10)", border: "1px solid rgba(96,119,106,0.2)" }}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-[14px] font-bold text-slate-900 mb-1 group-hover:text-[#4F6359] transition-colors">{item.title}</p>
                  <p className="text-[12px] text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
