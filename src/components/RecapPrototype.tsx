"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PhoneFit, phoneFrameClass } from "./Phone";
import type { Concept } from "@/content/types";

// A tap-through, story-style prototype of a year-in-review concept, built only
// from the concept's own title, tagline and sample data. It lives inside a phone
// frame and carries the concept's own colors, the way screenshots do elsewhere.

const STEP_MS = 5000;

// Card treatments, in order, echoing the one-pager's stat cards.
const looks = [
  { bg: "#e50914", fg: "#ffffff", sub: "rgba(255,255,255,0.86)", eyebrow: "#ffffff" },
  { bg: "#f4f4f0", fg: "#141414", sub: "#3a3a3a", eyebrow: "#c8102e" },
  { bg: "#1c1c1f", fg: "#ffffff", sub: "rgba(255,255,255,0.78)", eyebrow: "#ff5a5f" },
  { bg: "#3b0a0d", fg: "#ffffff", sub: "rgba(255,255,255,0.82)", eyebrow: "#ff8a8f" },
];

type Slide =
  | { kind: "intro" }
  | { kind: "stat"; label: string; value: string; detail?: string; look: (typeof looks)[number] }
  | { kind: "share" };

export function RecapPrototype({ concept }: { concept: Concept }) {
  const items = concept.sampleData?.items ?? [];
  const slides: Slide[] = [
    { kind: "intro" },
    ...items.map((it, i) => ({ kind: "stat" as const, ...it, look: looks[i % looks.length] })),
    { kind: "share" },
  ];
  const last = slides.length - 1;

  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback((n: number) => setIndex(Math.max(0, Math.min(last, n))), [last]);
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  // Auto-advance like a story, except on the intro (waits for a tap) and the last card.
  const autoplay = !reduce && index > 0 && index < last;
  const paused = held || !visible;

  const slide = slides[index];
  // Chrome (progress bars, sample label) flips to dark ink on the light card.
  const light = slide.kind === "stat" && slide.look.bg === "#f4f4f0";
  const chrome = light ? "20,20,20" : "255,255,255";

  return (
    <div className="flex flex-col items-center">
      <PhoneFit>
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="prototype"
        aria-label={`${concept.title} prototype, card ${index + 1} of ${slides.length}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
        className={phoneFrameClass.replace(" text-white", "")}
      >
        {/* Progress */}
        <div className="absolute inset-x-4 top-4 z-20 flex gap-1" aria-hidden="true">
          {slides.map((_, i) => (
            <div key={i} className="h-[3px] flex-1 overflow-hidden rounded-full" style={{ background: `rgba(${chrome},0.25)` }}>
              {i < index && <div className="h-full w-full" style={{ background: `rgb(${chrome})` }} />}
              {i === index && (
                <div
                  key={`bar-${index}`}
                  className="h-full"
                  style={{
                    background: `rgb(${chrome})`,
                    ...(autoplay
                      ? { animation: `proto-fill ${STEP_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }
                      : { width: "100%" }),
                  }}
                  onAnimationEnd={autoplay ? next : undefined}
                />
              )}
            </div>
          ))}
        </div>

        {/* Slide */}
        <div key={index} className="absolute inset-0 flex flex-col" aria-live="polite">
          {slide.kind === "intro" && (
            <div className="flex h-full flex-col justify-center px-7 text-white">
              <p className="proto-in text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#ff5a5f]">Product concept</p>
              <p className="proto-in mt-3 text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.04em]" style={{ animationDelay: "80ms" }}>
                {concept.title}
              </p>
              <p className="proto-in mt-4 text-[1.05rem] leading-snug text-white/80" style={{ animationDelay: "160ms" }}>
                {concept.tagline}
              </p>
              <p className="proto-in mt-10 text-[0.85rem] text-white/60" style={{ animationDelay: "320ms" }}>
                Tap to start
              </p>
            </div>
          )}

          {slide.kind === "stat" && (
            <div className="flex h-full flex-col justify-center px-7" style={{ background: slide.look.bg, color: slide.look.fg }}>
              <p className="proto-in text-[0.72rem] font-bold uppercase tracking-[0.14em]" style={{ color: slide.look.eyebrow }}>
                {slide.label}
              </p>
              {slide.value.includes(", ") ? (
                <ol className="mt-4 space-y-1.5">
                  {slide.value.split(", ").map((v, i) => (
                    <li key={v} className="proto-in text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em]" style={{ animationDelay: `${90 + i * 110}ms` }}>
                      {i + 1}. {v}
                    </li>
                  ))}
                </ol>
              ) : (
                <p
                  className={`proto-pop mt-3 font-extrabold leading-[0.95] tracking-[-0.045em] ${
                    Math.max(...String(slide.value).split(" ").map((w) => w.length)) > 6 ? "text-[2.6rem]" : "text-[3.6rem]"
                  }`}
                  style={{ animationDelay: "90ms" }}
                >
                  {slide.value}
                </p>
              )}
              {slide.detail && (
                <p className="proto-in mt-6 text-[1rem] leading-[1.45]" style={{ color: slide.look.sub, animationDelay: "380ms" }}>
                  {slide.detail}
                </p>
              )}
            </div>
          )}

          {slide.kind === "share" && (
            <div className="flex h-full flex-col justify-center px-6 text-white">
              <div className="proto-pop rounded-3xl bg-gradient-to-b from-[#e50914] to-[#7a0710] p-5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)]">
                <p className="text-[1.5rem] font-extrabold leading-none tracking-[-0.04em]">{concept.title}</p>
                <dl className="mt-5 space-y-3">
                  {items.map((it) => (
                    <div key={it.label}>
                      <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-white/70">{it.label}</dt>
                      <dd className="text-[0.98rem] font-bold leading-tight">{it.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(0);
                }}
                className="proto-in relative z-30 mx-auto mt-6 rounded-full bg-white px-5 py-2 text-[0.9rem] font-semibold text-[#141414]"
                style={{ animationDelay: "250ms" }}
              >
                Watch again
              </button>
            </div>
          )}
        </div>

        {/* Tap zones: left third goes back, the rest goes forward. Hold to pause. */}
        <div className="absolute inset-0 z-10 flex">
          <button
            type="button"
            aria-label="Previous card"
            className="h-full w-1/3 cursor-w-resize focus:outline-none"
            onClick={prev}
            onPointerDown={() => setHeld(true)}
            onPointerUp={() => setHeld(false)}
            onPointerLeave={() => setHeld(false)}
          />
          <button
            type="button"
            aria-label="Next card"
            className={`h-full w-2/3 focus:outline-none ${index === last ? "pointer-events-none" : "cursor-e-resize"}`}
            onClick={next}
            onPointerDown={() => setHeld(true)}
            onPointerUp={() => setHeld(false)}
            onPointerLeave={() => setHeld(false)}
          />
        </div>

        {/* Sample label, always visible */}
        {concept.sampleData?.note && (
          <p className="pointer-events-none absolute inset-x-0 bottom-4 z-20 text-center text-[0.62rem] tracking-[0.02em]" style={{ color: `rgba(${chrome},0.7)` }}>
            {concept.sampleData.note}
          </p>
        )}
      </div>
      </PhoneFit>
      <p className="mt-5 text-center text-[0.85rem] text-steel">Tap the right side to go forward, the left to go back. Hold to pause.</p>
    </div>
  );
}
