"use client";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "../lib/data";

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

export default function TestimonialsSlider() {
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    mode: "snap",
    slides: {
      perView: 1.1,
      spacing: 16,
    },
    breakpoints: {
      "(min-width: 768px)": {
        slides: { perView: 2.1, spacing: 20 },
      },
      "(min-width: 1200px)": {
        slides: { perView: 3, spacing: 24 },
      },
    },
  });

  return (
    <div>
      {/* Slider */}
      <div ref={sliderRef} className="keen-slider">
        {testimonials.slice(0, 6).map((t) => (
          <div key={t.id} className="keen-slider__slide">
            <div className="card p-7 flex flex-col h-full">
              <div className="flex gap-0.5 mb-4">
                {STAR_KEYS.map((key, si) => (
                  <Star key={key} className="w-3.5 h-3.5" fill={si < t.rating ? "#60776A" : "#DDE3DC"} stroke="none" />
                ))}
              </div>
              <p
                className="text-slate-600 leading-relaxed mb-6 flex-1"
                style={{ fontFamily: "var(--font-montserrat)", fontSize: "17px", lineHeight: 1.6 }}
              >
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="avatar" style={{ background: "linear-gradient(135deg, #60776A, #60776A)" }}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-slate-900">{t.name}</p>
                  <p className="text-[11px] text-slate-400">{t.role}</p>
                </div>
                <span className={`ml-auto badge text-[10px] ${t.type === "clinic" ? "badge-primary" : "badge-teal"}`}>
                  {t.type === "clinic" ? "Klinika" : "Akademiya"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 mt-8">
        <button
          aria-label="Əvvəlki"
          onClick={() => instanceRef.current?.prev()}
          className="w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 text-slate-500 hover:border-[#60776A] hover:text-[#60776A] transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          aria-label="Növbəti"
          onClick={() => instanceRef.current?.next()}
          className="w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 text-slate-500 hover:border-[#60776A] hover:text-[#60776A] transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
