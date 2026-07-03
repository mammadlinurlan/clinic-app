"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Check, ChevronRight, ArrowLeft, Sparkles, Droplets, Zap, FlaskConical,
  Layers, Activity, Lock, Stethoscope, Star, CalendarDays, Clock,
} from "lucide-react";
import { services, doctors } from "../lib/data";
import { DOCTOR_PHOTOS } from "../lib/portraits";

type BookingData = {
  serviceId: string;
  doctorId: string;
  date: number | null;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
};

const STEPS = [
  { id: 1, label: "Müalicə Seç" },
  { id: 2, label: "Həkim Seç" },
  { id: 3, label: "Tarix & Vaxt" },
  { id: 4, label: "Təsdiq" },
];

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "14:00",
  "14:30", "15:00", "15:30", "16:00",
];

const CALENDAR_DAYS = [null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];
const WEEKDAYS = ["B.e", "Ç.a", "Çər", "C.a", "Cüm", "Şən", "Baz"];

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

const DOCTOR_BG: Record<string, string> = {
  "dr-sarah-chen":   "linear-gradient(160deg, #2a0a14, #521630)",
  "dr-james-walker": "linear-gradient(160deg, #0a1628, #1a3052)",
  "dr-amara-osei":   "linear-gradient(160deg, #0a1e1c, #1a3e38)",
  "dr-elena-russo":  "linear-gradient(160deg, #1e0f2e, #3a2258)",
  "dr-marcus-lee":   "linear-gradient(160deg, #2e1f0d, #523815)",
  "dr-nina-patel":   "linear-gradient(160deg, #0f1030, #232660)",
};

export default function BookPage() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<BookingData>({
    serviceId: "", doctorId: "", date: null, time: "",
    firstName: "", lastName: "", email: "", phone: "", notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedService = services.find((s) => s.id === booking.serviceId);
  const selectedDoctor = doctors.find((d) => d.id === booking.doctorId);

  function handleSubmit() {
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center" style={{ background: "#F3F4F0" }}>
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
          className="w-20 h-20 rounded-full flex items-center justify-center text-[#FFFFFF] mb-6"
          style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 12px 40px rgba(96,119,106,0.4)" }}
        >
          <Check className="w-9 h-9" strokeWidth={2.5} />
        </motion.div>
        <h1 className="text-slate-900 mb-3" style={{ fontFamily: "var(--font-montserrat)", fontSize: "40px", fontWeight: 600 }}>
          Görüş Rezerv Edildi!
        </h1>
        <p className="text-[16px] text-slate-500 max-w-[400px] mb-2">
          Görüşünüz təsdiqləndi. Təsdiq e-poçtu <strong>{booking.email}</strong> ünvanına göndərildi.
        </p>
        {selectedDoctor && (
          <p className="text-[14px] text-slate-400 mb-8">
            {selectedDoctor.name} ilə · İyul {booking.date}, 2026 · {booking.time}
          </p>
        )}
        <div className="flex gap-4">
          <Link href="/" className="btn-secondary">Ana Səhifəyə Qayıt</Link>
          <Link href="/clinic" className="btn-primary">Müalicələrə Bax</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-6" style={{ background: "#F3F4F0" }}>
      <div className="max-w-[860px] mx-auto">
        {/* Header */}
        <div className="mb-10">
          <Link href="/" className="inline-flex items-center gap-2 text-[13px] text-slate-400 hover:text-slate-600 mb-6 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Ana səhifəyə qayıt
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-[11px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.12)" }}>
              <Stethoscope className="w-4 h-4 text-[#4F6359]" />
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359]">Klinika Rezervasiyası</p>
          </div>
          <h1 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(34px, 5vw, 48px)", fontWeight: 600, lineHeight: 1.0 }}>
            Görüş Rezerv Et
          </h1>
        </div>

        {/* Minimalist stepper timeline */}
        <div className="flex items-center mb-10">
          {STEPS.map((s, i) => {
            const done = step > s.id;
            const active = step === s.id;
            return (
              <div key={s.id} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-2">
                  <button
                    onClick={() => step > s.id && setStep(s.id)}
                    className="relative flex items-center justify-center transition-all"
                    style={{
                      width: 36, height: 36, borderRadius: "50%",
                      background: active ? "linear-gradient(135deg, #60776A, #60776A)" : done ? "rgba(96,119,106,0.12)" : "#FFFFFF",
                      border: done ? "1.5px solid #60776A" : active ? "none" : "1.5px solid #DDE3DC",
                      color: active ? "#FFFFFF" : done ? "#4F6359" : "#B0ABA0",
                      boxShadow: active ? "0 4px 14px rgba(96,119,106,0.4)" : "none",
                      cursor: done ? "pointer" : "default",
                    }}
                  >
                    {done ? <Check className="w-4 h-4" strokeWidth={2.5} /> : <span className="text-[13px] font-bold">{s.id}</span>}
                  </button>
                  <span className="text-[10px] font-medium whitespace-nowrap hidden sm:block"
                    style={{ color: step >= s.id ? "#4F6359" : "#94a3b8" }}>
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-[1.5px] mx-2 sm:mx-3 mb-4 rounded-full overflow-hidden" style={{ background: "#DDE3DC" }}>
                    <div className="h-full rounded-full transition-all duration-500"
                      style={{ width: done ? "100%" : "0%", background: "linear-gradient(90deg, #60776A, #60776A)" }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Step content */}
        <div className="card p-8 md:p-10">
          <AnimatePresence mode="wait">

            {/* ─── STEP 1: Treatment ─── */}
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                <h2 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "28px", fontWeight: 600 }}>
                  Hansı müalicəni axtarırsınız?
                </h2>
                <p className="text-[14px] text-slate-500 mb-7">Davam etmək üçün bir müalicə seçin.</p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {services.map((service) => {
                    const sel = booking.serviceId === service.id;
                    return (
                      <button
                        key={service.id}
                        onClick={() => {
                          setBooking((b) => ({ ...b, serviceId: service.id }));
                          setTimeout(() => setStep(2), 220);
                        }}
                        className={`select-card text-left group ${sel ? "selected" : ""}`}
                      >
                        <div className="flex items-start gap-3">
                          <motion.div
                            whileHover={{ rotate: -8, scale: 1.08 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="w-10 h-10 rounded-[12px] flex items-center justify-center text-white shrink-0"
                            style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 3px 10px rgba(96,119,106,0.3)" }}
                          >
                            {SERVICE_ICONS[service.id] ?? <Sparkles className="w-5 h-5" />}
                          </motion.div>
                          <div>
                            <p className="text-[14px] font-bold text-slate-900">{service.name}</p>
                            <p className="text-[12px] text-slate-500">{service.duration} · {service.price}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* ─── STEP 2: Doctor ─── */}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                <h2 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "28px", fontWeight: 600 }}>
                  Həkiminizi seçin
                </h2>
                <p className="text-[14px] text-slate-500 mb-7">
                  <span className="font-semibold text-slate-700">{selectedService?.name}</span> ilə təcrübəli həkimlər.
                </p>

                <div className="space-y-3 mb-8">
                  {doctors.map((doctor) => {
                    const sel = booking.doctorId === doctor.id;
                    return (
                      <button
                        key={doctor.id}
                        onClick={() => {
                          setBooking((b) => ({ ...b, doctorId: doctor.id }));
                          setTimeout(() => setStep(3), 220);
                        }}
                        className={`select-card w-full text-left flex items-center gap-4 ${sel ? "selected" : ""}`}
                        disabled={!doctor.available}
                        style={{ opacity: doctor.available ? 1 : 0.5 }}
                      >
                        <div className="relative w-12 h-14 rounded-[12px] overflow-hidden shrink-0"
                          style={{ background: DOCTOR_BG[doctor.id] ?? "linear-gradient(160deg, #0f1a24, #1e2f41)" }}>
                          {DOCTOR_PHOTOS[doctor.id] && (
                            <img src={DOCTOR_PHOTOS[doctor.id]} alt={doctor.name} className="absolute inset-0 w-full h-full object-cover object-top" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-[15px] font-bold text-slate-900">{doctor.name}</p>
                          <p className="text-[12px] text-slate-500">{doctor.specialty} · {doctor.experience} il</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-[13px] font-semibold text-slate-900 flex items-center gap-1 justify-end">
                            <Star className="w-3 h-3" fill="#60776A" stroke="none" /> {doctor.rating}
                          </p>
                          <p className="text-[11px]" style={{ color: doctor.available ? "#059669" : "#dc2626" }}>
                            {doctor.available ? "Mövcuddur" : "Gözləmə siyahısı"}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button onClick={() => setStep(1)} className="text-[13px] text-slate-400 hover:text-slate-600 flex items-center gap-1.5 transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" /> Müalicəni dəyiş
                </button>
              </motion.div>
            )}

            {/* ─── STEP 3: Date & Time ─── */}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                <h2 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "28px", fontWeight: 600 }}>
                  Tarix və vaxt seçin
                </h2>
                <p className="text-[14px] text-slate-500 mb-7">
                  <span className="font-semibold text-slate-700">{selectedDoctor?.name}</span> ilə · İyul 2026
                </p>

                <div className="grid md:grid-cols-[1.1fr_1fr] gap-8">
                  {/* Calendar */}
                  <div className="rounded-[20px] p-5" style={{ background: "white", border: "1px solid #DDE3DC", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
                    <div className="flex items-center gap-2 mb-5">
                      <CalendarDays className="w-4 h-4 text-[#4F6359]" />
                      <p className="text-[13px] font-semibold text-slate-700">İyul 2026</p>
                    </div>
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {WEEKDAYS.map((d) => (
                        <div key={d} className="text-[10px] font-semibold text-slate-400 text-center py-1">{d}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1.5">
                      {CALENDAR_DAYS.map((day, i) => {
                        if (!day) return <div key={`empty-${i}`} />;
                        const isPast = day < 14;
                        const isSelected = booking.date === day;
                        return (
                          <button
                            key={day}
                            onClick={() => !isPast && setBooking((b) => ({ ...b, date: day }))}
                            disabled={isPast}
                            className="aspect-square rounded-[10px] flex items-center justify-center text-[13px] font-medium transition-all"
                            style={isSelected ? {
                              background: "linear-gradient(135deg, #60776A, #60776A)",
                              color: "#FFFFFF",
                              boxShadow: "0 4px 12px rgba(96,119,106,0.35)",
                            } : isPast ? {
                              color: "#CBD5E1", cursor: "not-allowed",
                            } : {
                              color: "#475569", background: "#F3F4F0",
                            }}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time slots — glassmorphism capsules */}
                  <div>
                    <div className="flex items-center gap-2 mb-5">
                      <Clock className="w-4 h-4 text-[#4F6359]" />
                      <p className="text-[13px] font-semibold text-slate-700">Vaxt seçin</p>
                    </div>
                    {booking.date ? (
                      <div className="grid grid-cols-3 gap-2.5">
                        {TIME_SLOTS.map((slot) => {
                          const sel = booking.time === slot;
                          return (
                            <button
                              key={slot}
                              onClick={() => setBooking((b) => ({ ...b, time: slot }))}
                              className="py-2.5 rounded-[12px] text-[13px] font-semibold transition-all"
                              style={sel ? {
                                background: "linear-gradient(135deg, #60776A, #60776A)",
                                color: "#FFFFFF",
                                boxShadow: "0 4px 12px rgba(96,119,106,0.32)",
                              } : {
                                background: "rgba(255,255,255,0.6)",
                                backdropFilter: "blur(8px)",
                                border: "1px solid rgba(96,119,106,0.18)",
                                color: "#475569",
                              }}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-[200px] rounded-[16px]" style={{ background: "#F3F4F0" }}>
                        <CalendarDays className="w-7 h-7 text-[#A9B4AC] mb-2" />
                        <p className="text-[13px] text-slate-400">Əvvəlcə tarix seçin</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
                  <button onClick={() => setStep(2)} className="text-[13px] text-slate-400 hover:text-slate-600 flex items-center gap-1.5 transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" /> Geri
                  </button>
                  <button
                    onClick={() => booking.date && booking.time && setStep(4)}
                    disabled={!booking.date || !booking.time}
                    className="btn-primary"
                    style={{ opacity: booking.date && booking.time ? 1 : 0.5 }}
                  >
                    Davam Et <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ─── STEP 4: Confirm ─── */}
            {step === 4 && (
              <motion.div key="s4" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                <h2 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "28px", fontWeight: 600 }}>
                  Görüşünüzü təsdiqləyin
                </h2>
                <p className="text-[14px] text-slate-500 mb-7">Rezervasiyanızı nəzərdən keçirin və məlumatlarınızı daxil edin.</p>

                {/* Summary */}
                <div className="rounded-[16px] p-5 mb-7" style={{ background: "linear-gradient(135deg, rgba(96,119,106,0.06), rgba(96,119,106,0.06))", border: "1px solid rgba(96,119,106,0.18)" }}>
                  <p className="text-[11px] font-semibold text-[#4F6359] uppercase tracking-wider mb-4">Rezervasiya Xülasəsi</p>
                  <div className="space-y-3">
                    {[
                      { l: "Müalicə", v: selectedService?.name },
                      { l: "Həkim", v: selectedDoctor?.name },
                      { l: "Tarix", v: `İyul ${booking.date}, 2026` },
                      { l: "Vaxt", v: booking.time },
                    ].map((row) => (
                      <div key={row.l} className="flex justify-between">
                        <span className="text-[13px] text-slate-500">{row.l}</span>
                        <span className="text-[13px] font-semibold text-slate-900">{row.v}</span>
                      </div>
                    ))}
                    <div className="flex justify-between pt-3 border-t" style={{ borderColor: "rgba(96,119,106,0.2)" }}>
                      <span className="text-[13px] font-semibold text-slate-700">Təxmini Qiymət</span>
                      <span className="text-[16px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>{selectedService?.price}</span>
                    </div>
                  </div>
                </div>

                {/* Patient form */}
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Ad</label>
                    <input className="input-field" placeholder="Əli" value={booking.firstName}
                      onChange={(e) => setBooking((b) => ({ ...b, firstName: e.target.value }))} />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Soyad</label>
                    <input className="input-field" placeholder="Həsənov" value={booking.lastName}
                      onChange={(e) => setBooking((b) => ({ ...b, lastName: e.target.value }))} />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">E-poçt ünvanı</label>
                    <input className="input-field" type="email" placeholder="ali@example.com" value={booking.email}
                      onChange={(e) => setBooking((b) => ({ ...b, email: e.target.value }))} />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Telefon nömrəsi</label>
                    <input className="input-field" type="tel" placeholder="+994 50 000 00 00" value={booking.phone}
                      onChange={(e) => setBooking((b) => ({ ...b, phone: e.target.value }))} />
                  </div>
                </div>
                <div className="mb-7">
                  <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Əlavə qeydlər (isteğe bağlı)</label>
                  <textarea className="input-field" placeholder="Tibbi tarix, allergiya və ya həkimə suallarınız..." rows={3}
                    value={booking.notes} onChange={(e) => setBooking((b) => ({ ...b, notes: e.target.value }))} />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button onClick={() => setStep(3)} className="text-[13px] text-slate-400 hover:text-slate-600 flex items-center gap-1.5 transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" /> Geri
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={!booking.firstName || !booking.email}
                    className="btn-primary"
                    style={{ opacity: booking.firstName && booking.email ? 1 : 0.5 }}
                  >
                    Görüşü Təsdiqlə <Check className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Security note */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <Lock className="w-3.5 h-3.5 text-slate-300" />
          <p className="text-[12px] text-slate-400">Məlumatlarınız şifrələnir və üçüncü tərəflərlə paylaşılmır.</p>
        </div>
      </div>
    </div>
  );
}
