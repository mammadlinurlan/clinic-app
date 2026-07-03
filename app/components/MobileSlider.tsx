"use client";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import React from "react";

export default function MobileSlider({
  children,
  desktopClass = "md:grid md:grid-cols-3 md:gap-6",
  perView = 1.15,
  spacing = 14,
}: Readonly<{
  children: React.ReactNode;
  desktopClass?: string;
  perView?: number;
  spacing?: number;
}>) {
  const [sliderRef] = useKeenSlider<HTMLDivElement>({
    loop: false,
    slides: { perView, spacing },
  });

  const items = React.Children.toArray(children);

  return (
    <>
      {/* Mobile slider — md:hidden! forces display:none even over keen-slider's JS display:flex */}
      <div ref={sliderRef} className="keen-slider md:hidden!">
        {items.map((child) => (
          <div key={(child as React.ReactElement).key ?? undefined} className="keen-slider__slide">
            {child}
          </div>
        ))}
      </div>

      {/* Desktop: regular layout */}
      <div className={`hidden ${desktopClass}`}>
        {items}
      </div>
    </>
  );
}
