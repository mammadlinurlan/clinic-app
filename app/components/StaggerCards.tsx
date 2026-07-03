"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StaggerCards({
  children,
  className,
  stagger = 0.08,
  y = 32,
  x = 0,
  duration = 0.65,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  x?: number;
  duration?: number;
}>) {
  const el = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!el.current?.children.length) return;
      const cards = gsap.utils.toArray<Element>(el.current.children);

      // Set initial hidden state synchronously (runs in useLayoutEffect — before browser paint)
      gsap.set(cards, { opacity: 0, y, x });

      gsap.to(cards, {
        scrollTrigger: { trigger: el.current, start: "top 88%", once: true },
        y: 0,
        x: 0,
        opacity: 1,
        duration,
        stagger,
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
