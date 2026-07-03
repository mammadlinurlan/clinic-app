import Link from "next/link";

const clinicLinks = [
  { href: "/clinic", label: "Müalicələrimiz" },
  { href: "/doctors", label: "Həkimlərlə Tanış Ol" },
  { href: "/book", label: "Görüş Rezerv Et" },
  { href: "/contact", label: "Klinika Yeri" },
];

const academyLinks = [
  { href: "/academy", label: "Tədris Proqramları" },
  { href: "/trainers", label: "Təlimçilərimiz" },
  { href: "/enroll", label: "İndi Qeydiyyat Ol" },
  { href: "/contact", label: "Akademiya Sorğuları" },
];

const companyLinks = [
  { href: "/contact", label: "Bizimlə Əlaqə" },
  { href: "/contact", label: "Məxfilik Siyasəti" },
  { href: "/contact", label: "İstifadə Şərtləri" },
  { href: "/contact", label: "Çərəz Parametrləri" },
];

export default function Footer() {
  return (
    <footer className="text-white relative overflow-hidden" style={{ background: "#1E2925" }}>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(96,119,106,0.06) 0%, transparent 65%)", transform: "translate(30%, -30%)" }} />
      <div className="max-w-[1200px] mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <div
                className="w-9 h-9 rounded-[11px] flex items-center justify-center text-[#FFFFFF] text-[15px] font-bold"
                style={{ background: "linear-gradient(135deg, #60776A 0%, #60776A 100%)", fontFamily: "var(--font-montserrat)" }}
              >
                L
              </div>
              <span className="text-[22px] font-semibold text-white tracking-wide" style={{ fontFamily: "var(--font-montserrat)" }}>
                Luminae
              </span>
            </Link>
            <p className="text-slate-400 text-[14px] leading-relaxed mb-6 max-w-[220px]">
              Premium estetik tibb və peşəkar tədris. Gözəllik və peşəkarlıq standartlarını yüksəldirik.
            </p>
            <div className="flex gap-3">
              {["in", "tw", "ig", "yt"].map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-label={s.toUpperCase()}
                  className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[12px] font-bold text-slate-400 transition-all duration-150 hover:text-white hover:-translate-y-px cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {s.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Clinic */}
          <div>
            <h3 className="text-[13px] font-semibold text-slate-300 uppercase tracking-widest mb-5">
              Klinika
            </h3>
            <ul className="space-y-3">
              {clinicLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[14px] text-slate-400 hover:text-white transition-colors duration-150">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy */}
          <div>
            <h3 className="text-[13px] font-semibold text-slate-300 uppercase tracking-widest mb-5">
              Akademiya
            </h3>
            <ul className="space-y-3">
              {academyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[14px] text-slate-400 hover:text-white transition-colors duration-150">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[13px] font-semibold text-slate-300 uppercase tracking-widest mb-5">
              Şirkət
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[14px] text-slate-400 hover:text-white transition-colors duration-150">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2">
              <p className="text-[13px] text-slate-500">📍 12 Harley Street, London W1G 9PG</p>
              <p className="text-[13px] text-slate-500">📞 +44 20 7946 0958</p>
              <p className="text-[13px] text-slate-500">✉️ salam@luminae.clinic</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[13px] text-slate-500">
            © {new Date().getFullYear()} Luminae Klinika & Akademiya. Bütün hüquqlar qorunur.
          </p>
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ background: "linear-gradient(135deg, #60776A, #60776A)" }}
            />
            <span className="text-[13px] text-slate-500">
              Qayğı Keyfiyyəti Komissiyası (CQC) tərəfindən tənzimlənir
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
