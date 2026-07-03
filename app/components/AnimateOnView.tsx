"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AnimateOnView({
  children,
  className,
  delay = 0,
  y = 36,
  x = 0,
  duration = 0.75,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
}>) {
  const el = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(el.current, {
        scrollTrigger: { trigger: el.current, start: "top 88%", once: true },
        y,
        x,
        opacity: 0,
        duration,
        delay,
        ease: "power3.out",
      });
    },
    { scope: el }
  );

  return (
    <div ref={el} className={className}>
      {children}
    </div>
  );
}
