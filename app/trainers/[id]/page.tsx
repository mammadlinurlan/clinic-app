import type { Metadata } from "next";
import Link from "next/link";
import { Check, Star, ChevronRight, Users, Sparkles, Award, GraduationCap, Clock, MapPin } from "lucide-react";
import { trainers, programs } from "../../lib/data";
import { TRAINER_PHOTOS } from "../../lib/portraits";

const PORTRAIT_BG: Record<string, string> = {
  "dr-emma-wilson":   "linear-gradient(160deg, #1e0f2e 0%, #2d1a44 60%, #3a2258 100%)",
  "dr-rafael-costa":  "linear-gradient(160deg, #0a1628 0%, #12243e 60%, #1a3052 100%)",
  "dr-yuki-tanaka":   "linear-gradient(160deg, #2a0a14 0%, #3d1020 60%, #521630 100%)",
  "dr-pierre-dubois": "linear-gradient(160deg, #0a1e1c 0%, #102e2a 60%, #1a3e38 100%)",
};

export async function generateStaticParams() {
  return trainers.map((t) => ({ id: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const trainer = trainers.find((t) => t.id === id);
  return {
    title: trainer ? `${trainer.name} — Təlimçi Profili` : "Təlimçi Profili",
    description: trainer?.bio,
  };
}

export default async function TrainerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const trainer = trainers.find((t) => t.id === id);

  if (!trainer) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <GraduationCap className="w-14 h-14 text-[#60776A] mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
          Təlimçi tapılmadı
        </h1>
        <p className="text-slate-500 mb-6">Bu təlimçi profili mövcud deyil.</p>
        <Link href="/academy" className="btn-primary">Akademiyaya Bax</Link>
      </div>
    );
  }

  const trainerPrograms = programs.filter((p) => p.trainerId === trainer.id);
  const portraitBg = PORTRAIT_BG[trainer.id] ?? "linear-gradient(160deg, #0f1a24, #1e2f41)";

  return (
    <div style={{ background: "#F3F4F0" }}>

      {/* ─── Profile Hero ─── */}
      <section className="py-16 px-6 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(96,119,106,0.06) 0%, transparent 60%), #F3F4F0" }}>
        <div className="max-w-[1200px] mx-auto">
          <nav className="flex items-center gap-2 mb-10">
            <Link href="/" className="text-[12px] text-slate-400 hover:text-slate-600 transition-colors">Ana Səhifə</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <Link href="/trainers" className="text-[12px] text-slate-400 hover:text-slate-600 transition-colors">Təlimçilər</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[12px] text-slate-600 font-medium">{trainer.name}</span>
          </nav>

          <div className="grid lg:grid-cols-[1fr_380px] gap-12 items-start">
            {/* Left — profile info */}
            <div>
              <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
                {/* Portrait */}
                <div className="relative w-[150px] h-[190px] rounded-[24px] overflow-hidden shrink-0"
                  style={{ background: portraitBg, boxShadow: "0 12px 40px rgba(10,17,40,0.18)" }}>
                  {TRAINER_PHOTOS[trainer.id] && (
                    <img
                      src={TRAINER_PHOTOS[trainer.id]}
                      alt={trainer.name}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  )}
                  <div className="absolute pointer-events-none"
                    style={{ top: "-30px", right: "-30px", width: "150px", height: "150px", background: "radial-gradient(circle, rgba(96,119,106,0.2) 0%, transparent 60%)" }} />
                  <div className="absolute inset-4 border border-white/[0.08] rounded-[14px] pointer-events-none" />
                </div>

                <div className="pt-2">
                  {trainer.featured && (
                    <span className="badge badge-primary text-[11px] mb-3">✦ Seçilmiş Təlimçi</span>
                  )}
                  <h1 className="text-slate-900 mb-2"
                    style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(40px, 6vw, 60px)", fontWeight: 600, lineHeight: 1.0, letterSpacing: "-0.02em" }}>
                    {trainer.name}
                  </h1>
                  <p className="text-[16px] font-semibold text-[#4F6359] mb-1">{trainer.title}</p>
                  <p className="text-[14px] text-slate-500">{trainer.specialty}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mb-10">
                {[
                  { value: `${trainer.experience}il`, label: "Təcrübə" },
                  { value: `${(trainer.students / 1000).toFixed(1)}k`, label: "Tələbə" },
                  { value: `${trainer.programs}`, label: "Proqram" },
                  { value: `${trainer.rating}★`, label: "Reytinq" },
                ].map((stat) => (
                  <div key={stat.label} className="glass-card rounded-[16px] p-4 text-center">
                    <p className="text-[22px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>{stat.value}</p>
                    <p className="text-[11px] text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Long bio */}
              <div className="mb-10">
                <h2 className="text-slate-900 mb-4" style={{ fontFamily: "var(--font-montserrat)", fontSize: "26px", fontWeight: 600 }}>
                  {trainer.name} haqqında
                </h2>
                <p className="text-[15px] text-slate-500 leading-relaxed">{trainer.longBio}</p>
              </div>

              {/* Certifications */}
              <div className="mb-8">
                <h2 className="text-slate-900 mb-4" style={{ fontFamily: "var(--font-montserrat)", fontSize: "26px", fontWeight: 600 }}>
                  İxtisas & Sertifikatlar
                </h2>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {trainer.certifications.map((cert) => (
                    <div key={cert} className="flex items-center gap-3 p-3.5 rounded-[12px]" style={{ background: "white", border: "1px solid #DDE3DC" }}>
                      <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(96,119,106,0.12)" }}>
                        <Check className="w-3.5 h-3.5 text-[#4F6359]" />
                      </span>
                      <span className="text-[13px] text-slate-700 font-medium">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — sticky enroll card */}
            <div className="lg:sticky lg:top-24">
              <div className="card p-7">
                <div className="h-1.5 w-full rounded-full mb-6" style={{ background: "linear-gradient(90deg, #60776A, #60776A)" }} />
                <h3 className="text-slate-900 mb-2" style={{ fontFamily: "var(--font-montserrat)", fontSize: "24px", fontWeight: 600 }}>
                  {trainer.name.split(" ")[1]} ilə təlim
                </h3>
                <p className="text-[13px] text-slate-500 mb-6">
                  {trainer.programs} aktiv proqram · {trainer.reviews.toLocaleString()} rəy
                </p>

                <div className="space-y-3.5 mb-6">
                  {[
                    { icon: <Users className="w-4 h-4 text-[#4F6359]" />, label: "Kiçik qrup seansları" },
                    { icon: <Sparkles className="w-4 h-4 text-[#4F6359]" />, label: "Əllə klinik praktika" },
                    { icon: <Award className="w-4 h-4 text-[#4F6359]" />, label: "Beynəlxalq sertifikatlı" },
                    { icon: <GraduationCap className="w-4 h-4 text-[#4F6359]" />, label: "Sonrakı mentorluq dəstəyi" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      {item.icon}
                      <span className="text-[13px] text-slate-600">{item.label}</span>
                    </div>
                  ))}
                </div>

                <Link href="/enroll" className="btn-primary w-full justify-center mb-3">
                  Proqrama Qeydiyyat Ol <ChevronRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn-secondary w-full justify-center">
                  Sual Ver
                </Link>

                <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5" fill={s <= Math.round(trainer.rating) ? "#60776A" : "#DDE3DC"} stroke="none" />
                  ))}
                  <span className="text-[12px] text-slate-400 ml-1.5">{trainer.rating} · {trainer.reviews.toLocaleString()} rəy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Trainer's programs ─── */}
      {trainerPrograms.length > 0 && (
        <section className="py-20 px-6 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="mb-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#4F6359] mb-3">Proqramlar</p>
              <h2 className="text-slate-900" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 600, lineHeight: 1.05 }}>
                {trainer.name.split(" ")[1]} tərəfindən tədris edilən proqramlar
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trainerPrograms.map((program) => {
                const seatsLeft = program.maxSeats - program.enrolled;
                const pct = Math.round((program.enrolled / program.maxSeats) * 100);
                return (
                  <div key={program.id} className="card p-7 flex flex-col">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-11 h-11 rounded-[13px] shrink-0 flex items-center justify-center text-white"
                        style={{ background: "linear-gradient(135deg, #60776A, #60776A)", boxShadow: "0 4px 12px rgba(96,119,106,0.3)" }}>
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="badge badge-slate text-[10px] mb-1">{program.category}</span>
                        <h3 className="text-[15px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>
                          {program.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-[13px] text-slate-500 leading-relaxed flex-1 mb-4 line-clamp-3">{program.description}</p>

                    <div className="space-y-2 py-3 border-y border-slate-100 mb-4">
                      <div className="flex items-center gap-2 text-[12px] text-slate-600">
                        <Clock className="w-3.5 h-3.5 text-[#60776A]" /> {program.duration}
                      </div>
                      <div className="flex items-center gap-2 text-[12px] text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-[#60776A]" /> {program.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-[3px] bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full"
                            style={{ width: `${pct}%`, background: pct > 80 ? "linear-gradient(90deg, #f43f5e, #fb7185)" : "linear-gradient(90deg, #60776A, #60776A)" }} />
                        </div>
                        <span className="text-[11px] font-medium" style={{ color: seatsLeft <= 5 ? "#dc2626" : "#059669" }}>{seatsLeft} boş</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <p className="text-[20px] font-bold text-slate-900" style={{ fontFamily: "var(--font-montserrat)" }}>
                        {program.price.toLocaleString()} AZN
                      </p>
                      <Link href="/enroll"
                        className="flex-1 flex items-center justify-center py-2.5 rounded-[11px] text-[13px] font-bold transition-all hover:-translate-y-px"
                        style={{ background: "linear-gradient(135deg, #60776A, #60776A)", color: "#FFFFFF", boxShadow: "0 2px 8px rgba(96,119,106,0.28)" }}>
                        Qeydiyyat Ol
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ─── Other trainers ─── */}
      <section className="py-20 px-6 bg-section-alt">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-slate-900 mb-8" style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(26px, 3.5vw, 36px)", fontWeight: 600 }}>
            Digər təlimçiləri kəşf edin
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {trainers.filter((t) => t.id !== trainer.id).map((t) => (
              <Link key={t.id} href={`/trainers/${t.id}`} className="card p-5 flex items-center gap-4 group">
                <div className="relative w-14 h-16 rounded-[14px] overflow-hidden shrink-0"
                  style={{ background: PORTRAIT_BG[t.id] ?? "linear-gradient(160deg, #0f1a24, #1e2f41)" }}>
                  {TRAINER_PHOTOS[t.id] && (
                    <img src={TRAINER_PHOTOS[t.id]} alt={t.name} className="absolute inset-0 w-full h-full object-cover object-top" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-bold text-slate-900 group-hover:text-[#4F6359] transition-colors" style={{ fontFamily: "var(--font-montserrat)" }}>
                    {t.name}
                  </p>
                  <p className="text-[12px] text-slate-500 truncate">{t.specialty}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 shrink-0 group-hover:text-[#60776A] transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
