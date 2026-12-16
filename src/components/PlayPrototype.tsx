"use client";

import { useState } from "react";
import type { PlaySample } from "@/content/prototypes";
import { PhoneFit, phoneFrameClass, SampleLabel } from "./Phone";

// Play: a short "which character are you" quiz that ends in a shareable card.
export function PlayPrototype({ sample, title }: { sample: PlaySample; title: string }) {
  const [step, setStep] = useState(-1); // -1 intro, 0..n-1 questions, n result
  const [tally, setTally] = useState<number[]>(() => sample.results.map(() => 0));
  const n = sample.questions.length;

  const winner = tally.indexOf(Math.max(...tally));
  const result = sample.results[winner];

  const answer = (r: number) => {
    setTally((t) => t.map((v, i) => (i === r ? v + 1 : v)));
    setStep((s) => s + 1);
  };
  const reset = () => {
    setTally(sample.results.map(() => 0));
    setStep(-1);
  };

  return (
    <PhoneFit>
    <div className={phoneFrameClass} role="region" aria-label={`${title} Play prototype`}>
      {step === -1 && (
        <div key="intro" className="absolute inset-0 flex flex-col justify-center px-7">
          <p className="proto-in text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#ff5a5f]">Play</p>
          <p className="proto-in mt-3 text-[2rem] font-extrabold leading-[1] tracking-[-0.04em]" style={{ animationDelay: "80ms" }}>
            {sample.title}
          </p>
          <p className="proto-in mt-4 text-[0.95rem] text-white/70" style={{ animationDelay: "160ms" }}>
            {n} questions. One card to share.
          </p>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="proto-in mt-8 self-start rounded-full bg-white px-5 py-2 text-[0.9rem] font-semibold text-[#141414]"
            style={{ animationDelay: "260ms" }}
          >
            Start
          </button>
        </div>
      )}

      {step >= 0 && step < n && (
        <div key={`q-${step}`} className="absolute inset-0 flex flex-col justify-center px-6">
          <div className="absolute inset-x-6 top-6 flex gap-1" aria-hidden="true">
            {sample.questions.map((_, i) => (
              <span key={i} className={`h-[3px] flex-1 rounded-full ${i <= step ? "bg-white" : "bg-white/25"}`} />
            ))}
          </div>
          <p className="proto-in text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white/60">
            Question {step + 1} of {n}
          </p>
          <p className="proto-in mt-2 text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em]" style={{ animationDelay: "60ms" }}>
            {sample.questions[step].q}
          </p>
          <div className="mt-6 space-y-2.5">
            {sample.questions[step].options.map((o, i) => (
              <button
                key={o.text}
                type="button"
                onClick={() => answer(o.result)}
                className="proto-in block w-full rounded-2xl bg-white/10 px-4 py-3 text-left text-[0.92rem] transition-colors hover:bg-white/20 active:bg-[#e50914]"
                style={{ animationDelay: `${140 + i * 80}ms` }}
              >
                {o.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === n && (
        <div key="result" className="absolute inset-0 flex flex-col justify-center px-6">
          <div className="proto-pop rounded-3xl bg-gradient-to-b from-[#f4f4f0] to-[#d9d9d2] p-6 text-[#141414] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)]">
            <p className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[#c8102e]">You are</p>
            <p className="mt-2 text-[2rem] font-extrabold leading-[0.98] tracking-[-0.04em]">{result.name}</p>
            <p className="mt-3 text-[0.95rem] leading-snug text-[#3a3a3a]">{result.line}</p>
            <p className="mt-5 text-[0.7rem] font-semibold text-[#6e6e73]">{title}</p>
          </div>
          <div className="proto-in mt-6 flex justify-center gap-2" style={{ animationDelay: "250ms" }}>
            <span className="rounded-full bg-[#e50914] px-5 py-2 text-[0.9rem] font-semibold">Share card</span>
            <button type="button" onClick={reset} className="rounded-full bg-white px-5 py-2 text-[0.9rem] font-semibold text-[#141414]">
              Play again
            </button>
          </div>
        </div>
      )}
      <SampleLabel text="Sample quiz, for illustration." />
    </div>
    </PhoneFit>
  );
}
