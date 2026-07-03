"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Check, ChevronRight, ArrowLeft, GraduationCap, CalendarDays,
  Lock, Star, Clock, MapPin, Sparkles,
} from "lucide-react";
import { programs, trainers } from "../lib/data";
import { TRAINER_PHOTOS } from "../lib/portraits";

type EnrollData = {
  programId: string;
  sessionDate: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  credentials: string;
  experience: string;
  goals: string;
};

const STEPS = [
  { id: 1, label: "Proqram Seç" },
  { id: 2, label: "Təlimçi" },
  { id: 3, label: "Seans Tarixi" },
  { id: 4, label: "Müraciət" },
];

const TRAINER_BG: Record<string, string> = {
  "dr-emma-wilson":   "linear-gradient(160deg, #1e0f2e, #3a2258)",
  "dr-rafael-costa":  "linear-gradient(160deg, #0a1628, #1a3052)",
  "dr-yuki-tanaka":   "linear-gradient(160deg, #2a0a14, #521630)",
  "dr-pierre-dubois": "linear-gradient(160deg, #0a1e1c, #1a3e38)",
};

const SESSION_DATES: Record<string, string[]> = {
  "botox-masterclass":           ["14–15 İyul, 2026", "6–7 Oktyabr, 2026", "19–20 Yanvar, 2027"],
  "advanced-fillers":            ["5–7 Avqust, 2026", "3–5 Noyabr, 2026"],
  "laser-masterclass":           ["22–23 İyul, 2026", "8–9 Sentyabr, 2026", "1–2 Dekabr, 2026"],
  "rf-microneedling-cert":       ["28 İyul, 2026", "21 Sentyabr, 2026", "16 Noyabr, 2026"],
  "facial-anatomy-cadaver":      ["3–4 Sentyabr, 2026", "11–12 Mart, 2027"],
  "chemical-peel-certification": ["18–19 Avqust, 2026", "26–27 Oktyabr, 2026"],
  "hifu-certification":          ["3 Avqust, 2026", "12 Oktyabr, 2026", "7 Dekabr, 2026"],
  "skin-health-program":         ["15–17 Sentyabr, 2026", "12–14 Yanvar, 2027"],
};

export default function EnrollPage() {
  const [step, setStep] = useState(1);
  const [enroll, setEnroll] = useState<EnrollData>({
    programId: "", sessionDate: "", firstName: "", lastName: "",
    email: "", phone: "", credentials: "", experience: "", goals: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedProgram = programs.find((p) => p.id === enroll.programId);
  const selectedTrainer = selectedProgram ? trainers.find((t) => t.id === selectedProgram.trainerId) : null;
  const availableDates = enroll.programId ? SESSION_DATES[enroll.programId] ?? [] : [];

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
        <span className="badge badge-primary mb-4">Müraciət Göndərildi</span>
        <h1 className="text-slate-900 mb-3" style={{ fontFamily: "var(--font-montserrat)", fontSize: "40px", fontWeight: 600 }}>
          Qeydiyyatınız tamamlandı!
        </h1>
        <p className="text-[16px] text-slate-500 max-w-[440px] mb-2">
          <strong>{selectedProgram?.title}</strong> proqramı üçün qeydiyyat müraciətiniz qəbul edildi.
        </p>
        <p className="text-[14px] text-slate-400 mb-8">
          Seans: {enroll.sessionDate} · 24 saat ərzində <strong>{enroll.email}</strong> ünvanı ilə əlaqə saxlayacağıq.
        </p>
        <div className="flex gap-4">
          <Link href="/" className="btn-secondary">Ana Səhifəyə Qayıt</Link>
          <Link href="/academy" className="btn-primary">Daha Çox Proqram</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-6" style={{ background: "#F3F4F0" }}>
      <div className="max-w-[900px] mx-auto">
        {/* Header */}
        <div className="mb-10">
          <Link href="/academy" className="inline-flex items-center gap-2 text-[13px] text-slate-400 hover:text-slate-600 mb-6 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Akademiyaya qayıt
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-[11px] flex items-center justify-center" style={{ background: "rgba(96,119,106,0.12)" }}>
              <GraduationCap className="w-4 h-4 text-[#4F6359]" />
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359]">Akademiya Qeydiyyatı</p>
          </div>
          <h1 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(34px, 5vw, 48px)", fontWeight: 600, lineHeight: 1.0 }}>
            Tədris Proqramına Qeydiyyat
          </h1>
        </div>

        {/* Stepper */}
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
                  <span className="text-[10px] font-medium whitespace-nowrap hidden sm:block" style={{ color: step >= s.id ? "#4F6359" : "#94a3b8" }}>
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

            {/* STEP 1: Select Program */}
            {step === 1 && (
              <motion.div key="e1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                <h2 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "28px", fontWeight: 600 }}>
                  Tədris proqramı seçin
                </h2>
                <p className="text-[14px] text-slate-500 mb-7">Qeydiyyatdan keçmək istədiyiniz proqramı seçin.</p>

                <div className="space-y-3">
                  {programs.map((program) => {
                    const seatsLeft = program.maxSeats - program.enrolled;
                    const sel = enroll.programId === program.id;
                    return (
                      <button
                        key={program.id}
                        onClick={() => {
                          setEnroll((e) => ({ ...e, programId: program.id, sessionDate: "" }));
                          setTimeout(() => setStep(2), 220);
                        }}
                        className={`select-card w-full text-left ${sel ? "selected" : ""}`}
                      >
                        <div className="flex items-start gap-4">
                          <motion.div
                            whileHover={{ rotate: -8, scale: 1.08 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="w-10 h-10 rounded-[12px] flex items-center justify-center text-white shrink-0"
                            style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 3px 10px rgba(96,119,106,0.3)" }}
                          >
                            <GraduationCap className="w-5 h-5" />
                          </motion.div>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <p className="text-[15px] font-bold text-slate-900">{program.title}</p>
                              {program.certified && <span className="badge badge-primary text-[10px]">Sertifikatlı</span>}
                            </div>
                            <p className="text-[12px] text-slate-500">
                              {program.trainerName} · {program.duration} · {program.location}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-[16px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>
                              {program.price.toLocaleString()} AZN
                            </p>
                            <p className="text-[11px]" style={{ color: seatsLeft <= 5 ? "#dc2626" : "#059669" }}>
                              {seatsLeft} yer qalıb
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 2: View Trainer */}
            {step === 2 && selectedTrainer && selectedProgram && (
              <motion.div key="e2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                <h2 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "28px", fontWeight: 600 }}>
                  Təlimçinizlə tanış olun
                </h2>
                <p className="text-[14px] text-slate-500 mb-7">
                  <span className="font-semibold text-slate-700">{selectedProgram.title}</span> proqramına qeydiyyatdan keçirsiniz.
                </p>

                <div className="rounded-[20px] p-6 mb-6" style={{ background: "linear-gradient(135deg, rgba(96,119,106,0.05), rgba(96,119,106,0.05))", border: "1px solid rgba(96,119,106,0.18)" }}>
                  <div className="flex items-start gap-5">
                    <div className="relative w-16 h-20 rounded-[16px] overflow-hidden shrink-0" style={{ background: TRAINER_BG[selectedTrainer.id] ?? "linear-gradient(160deg, #0f1a24, #1e2f41)" }}>
                      {TRAINER_PHOTOS[selectedTrainer.id] && (
                        <img src={TRAINER_PHOTOS[selectedTrainer.id]} alt={selectedTrainer.name} className="absolute inset-0 w-full h-full object-cover object-top" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[18px] font-bold text-slate-900 mb-0.5" style={{ fontFamily: "var(--font-montserrat)" }}>{selectedTrainer.name}</h3>
                      <p className="text-[14px] font-semibold text-[#4F6359] mb-2">{selectedTrainer.title}</p>
                      <div className="flex flex-wrap gap-3">
                        <span className="text-[12px] text-slate-500">{selectedTrainer.experience}il təcrübə</span>
                        <span className="text-slate-300">·</span>
                        <span className="text-[12px] text-slate-500">{(selectedTrainer.students / 1000).toFixed(1)}k tələbə</span>
                        <span className="text-slate-300">·</span>
                        <span className="text-[12px] text-slate-500 flex items-center gap-1"><Star className="w-3 h-3" fill="#60776A" stroke="none" />{selectedTrainer.rating}</span>
                      </div>
                    </div>
                    <Link href={`/trainers/${selectedTrainer.id}`} className="text-[12px] font-semibold text-[#4F6359] hover:text-[#60776A] flex items-center gap-1 shrink-0">
                      Tam Profil <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-[13px] text-slate-600 leading-relaxed mt-4">{selectedTrainer.bio}</p>
                </div>

                <div className="mb-6">
                  <p className="text-[13px] font-semibold text-slate-700 mb-3">Nə öyrənəcəksiniz</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedProgram.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(96,119,106,0.12)" }}>
                          <Check className="w-3 h-3 text-[#4F6359]" />
                        </span>
                        <span className="text-[13px] text-slate-600">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button onClick={() => setStep(1)} className="text-[13px] text-slate-400 hover:text-slate-600 flex items-center gap-1.5 transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" /> Proqramı dəyiş
                  </button>
                  <button onClick={() => setStep(3)} className="btn-primary">
                    Seans Tarixi Seç <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Session Date */}
            {step === 3 && selectedProgram && (
              <motion.div key="e3" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                <h2 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "28px", fontWeight: 600 }}>
                  Seans tarixi seçin
                </h2>
                <p className="text-[14px] text-slate-500 mb-7">
                  <span className="font-semibold text-slate-700">{selectedProgram.title}</span> üçün mövcud seanslar
                </p>

                <div className="space-y-3 mb-6">
                  {availableDates.map((date) => {
                    const sel = enroll.sessionDate === date;
                    return (
                      <button
                        key={date}
                        onClick={() => setEnroll((e) => ({ ...e, sessionDate: date }))}
                        className={`select-card w-full text-left flex items-center gap-4 ${sel ? "selected" : ""}`}
                      >
                        <div className="w-10 h-10 rounded-[12px] shrink-0 flex items-center justify-center"
                          style={sel ? { background: "linear-gradient(135deg, #60776A, #60776A)" } : { background: "rgba(96,119,106,0.1)" }}>
                          <CalendarDays className="w-5 h-5" style={{ color: sel ? "#FFFFFF" : "#4F6359" }} />
                        </div>
                        <div className="flex-1">
                          <p className="text-[15px] font-bold text-slate-900">{date}</p>
                          <p className="text-[12px] text-slate-500">{selectedProgram.location} · {selectedProgram.format} · {selectedProgram.duration}</p>
                        </div>
                        {sel && <span className="badge badge-primary text-[11px]">Seçildi</span>}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-[14px] p-4 mb-6" style={{ background: "#F3F4F0" }}>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="flex flex-col items-center">
                      <Clock className="w-4 h-4 text-[#60776A] mb-1.5" />
                      <p className="text-[10px] text-slate-400 mb-0.5">Müddət</p>
                      <p className="text-[12px] font-semibold text-slate-700">{selectedProgram.duration}</p>
                    </div>
                    <div className="flex flex-col items-center border-x border-slate-200/70">
                      <MapPin className="w-4 h-4 text-[#60776A] mb-1.5" />
                      <p className="text-[10px] text-slate-400 mb-0.5">Format</p>
                      <p className="text-[12px] font-semibold text-slate-700">{selectedProgram.format}</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <Sparkles className="w-4 h-4 text-[#60776A] mb-1.5" />
                      <p className="text-[10px] text-slate-400 mb-0.5">İnvestisiya</p>
                      <p className="text-[12px] font-semibold text-slate-700">{selectedProgram.price.toLocaleString()} AZN</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button onClick={() => setStep(2)} className="text-[13px] text-slate-400 hover:text-slate-600 flex items-center gap-1.5 transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" /> Geri
                  </button>
                  <button onClick={() => enroll.sessionDate && setStep(4)} disabled={!enroll.sessionDate} className="btn-primary" style={{ opacity: enroll.sessionDate ? 1 : 0.5 }}>
                    Müraciətə Davam Et <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Apply */}
            {step === 4 && selectedProgram && (
              <motion.div key="e4" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                <h2 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "28px", fontWeight: 600 }}>
                  Müraciətinizi tamamlayın
                </h2>
                <p className="text-[14px] text-slate-500 mb-7">
                  Bu proqramın sizə uyğun olduğundan əmin olmaq üçün təcrübəniz haqqında bizə məlumat verin.
                </p>

                <div className="rounded-[16px] p-5 mb-7" style={{ background: "linear-gradient(135deg, rgba(96,119,106,0.06), rgba(96,119,106,0.06))", border: "1px solid rgba(96,119,106,0.18)" }}>
                  <p className="text-[11px] font-semibold text-[#4F6359] uppercase tracking-wider mb-3">Qeydiyyat Xülasəsi</p>
                  <div className="space-y-2.5">
                    {[
                      { l: "Proqram", v: selectedProgram.title },
                      { l: "Təlimçi", v: selectedProgram.trainerName },
                      { l: "Seans", v: enroll.sessionDate },
                      { l: "Yer", v: selectedProgram.location },
                    ].map((row) => (
                      <div key={row.l} className="flex justify-between">
                        <span className="text-[13px] text-slate-500">{row.l}</span>
                        <span className="text-[13px] font-semibold text-slate-900">{row.v}</span>
                      </div>
                    ))}
                    <div className="flex justify-between pt-3 border-t" style={{ borderColor: "rgba(96,119,106,0.2)" }}>
                      <span className="text-[13px] font-semibold text-slate-700">Ümumi İnvestisiya</span>
                      <span className="text-[17px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>
                        {selectedProgram.price.toLocaleString()} AZN
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Ad</label>
                    <input className="input-field" placeholder="Dr. Aysel" value={enroll.firstName}
                      onChange={(e) => setEnroll((v) => ({ ...v, firstName: e.target.value }))} />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Soyad</label>
                    <input className="input-field" placeholder="Məmmədova" value={enroll.lastName}
                      onChange={(e) => setEnroll((v) => ({ ...v, lastName: e.target.value }))} />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Peşəkar E-poçt</label>
                    <input className="input-field" type="email" placeholder="dr.aysel@klinika.az" value={enroll.email}
                      onChange={(e) => setEnroll((v) => ({ ...v, email: e.target.value }))} />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Telefon nömrəsi</label>
                    <input className="input-field" type="tel" placeholder="+994 50 000 00 00" value={enroll.phone}
                      onChange={(e) => setEnroll((v) => ({ ...v, phone: e.target.value }))} />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Tibbi Diplom / Qeydiyyat Nömrəsi</label>
                  <input className="input-field" placeholder="AZ 1234567" value={enroll.credentials}
                    onChange={(e) => setEnroll((v) => ({ ...v, credentials: e.target.value }))} />
                </div>
                <div className="mb-4">
                  <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Klinik Təcrübə</label>
                  <select className="input-field" value={enroll.experience}
                    onChange={(e) => setEnroll((v) => ({ ...v, experience: e.target.value }))} style={{ appearance: "auto" }}>
                    <option value="">Təcrübə səviyyənizi seçin</option>
                    <option>Estetikada yeni (0–1 il)</option>
                    <option>Başlanğıc (1–3 il)</option>
                    <option>Orta (3–7 il)</option>
                    <option>İrəliləmiş (7–12 il)</option>
                    <option>Ekspert (12+ il)</option>
                  </select>
                </div>
                <div className="mb-7">
                  <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Bu proqrama niyə qoşulmaq istəyirsiniz?</label>
                  <textarea className="input-field" rows={3}
                    placeholder="Məqsədləriniz və bu təlimdən nə əldə etmək istədiyiniz haqqında bizə məlumat verin..."
                    value={enroll.goals} onChange={(e) => setEnroll((v) => ({ ...v, goals: e.target.value }))} />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button onClick={() => setStep(3)} className="text-[13px] text-slate-400 hover:text-slate-600 flex items-center gap-1.5 transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" /> Geri
                  </button>
                  <button onClick={handleSubmit} disabled={!enroll.firstName || !enroll.email || !enroll.credentials}
                    className="btn-primary" style={{ opacity: enroll.firstName && enroll.email && enroll.credentials ? 1 : 0.5 }}>
                    Müraciəti Göndər <Check className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-2 mt-6">
          <Lock className="w-3.5 h-3.5 text-slate-300" />
          <p className="text-[12px] text-slate-400">Məlumatlarınız təhlükəsizdir. Bütün müraciətləri 24 saat ərzində nəzərdən keçiririk.</p>
        </div>
      </div>
    </div>
  );
}
