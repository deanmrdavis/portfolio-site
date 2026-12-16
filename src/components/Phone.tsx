"use client";

import { useLayoutEffect, useRef, useState } from "react";

// Phone frame shared by the concept prototypes. The phone is laid out at one fixed design
// size (17.5rem wide, everything inside in rem) and PhoneFit scales the whole thing to the
// space it gets. Text and layout keep their proportions on any screen and at any browser
// text size, so nothing gets squeezed or cut off. (Before 2026-12-16 the frame width was in
// px while the text was in rem, so large-text settings and short screens overflowed it.)
export const phoneFrameClass =
  "relative aspect-[9/19] w-[17.5rem] select-none overflow-hidden rounded-[2.75rem] border-[0.625rem] border-[#111113] bg-[#0b0b0c] text-white shadow-[0_1.875rem_5rem_-1.875rem_rgba(0,0,0,0.55)]";

// The slot the phone appears in on the page: full size on phones, fitted to the window
// height from md up.
const slotClass =
  "relative aspect-[9/19] w-[min(300px,82vw)] md:w-[max(250px,min(280px,calc((100svh-300px)*9/19)))]";

export function PhoneFit({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const slot = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = slot.current;
    const phone = inner.current;
    if (!el || !phone) return;
    const fit = () => {
      const w = phone.offsetWidth;
      if (w) setScale(el.clientWidth / w);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    ro.observe(phone);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={slot} data-phone-slot="" className={`${slotClass} ${className}`}>
      <div
        ref={inner}
        className="absolute left-0 top-0 origin-top-left"
        style={{ transform: `scale(${scale || 1})`, visibility: scale ? "visible" : "hidden" }}
      >
        {children}
      </div>
    </div>
  );
}

export function SampleLabel({ text }: { text: string }) {
  return (
    <p className="pointer-events-none absolute inset-x-0 bottom-3 z-20 text-center text-[0.62rem] tracking-[0.02em] text-white/60">
      {text}
    </p>
  );
}
