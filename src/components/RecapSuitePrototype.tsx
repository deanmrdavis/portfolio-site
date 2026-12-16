"use client";

import { useRef, useState } from "react";
import type { Concept } from "@/content/types";
import type { CommunitySample, PlaySample, RecapStage } from "@/content/prototypes";
import { HomeIndicator, PrototypeStage, StatusBar } from "./PrototypeStage";

// Netflix Recap suite ("recap-story"), redesigned 2026-12-16 on the shared PrototypeStage.
// Now: Recap, a story of designed cards (each with a small chart built from the sample
// numbers) ending in a share card. Next: Community, a season's episode list where rooms
// unlock as you watch, a room, and opt-in taste matching. Later: Play, a three-question
// quiz with a result card. Dark streaming-app look without Netflix's logo or real artwork:
// abstract tiles stand in for posters. Words come from concept.json's sampleData and the
// approved Community and Play samples; step notes and labels are drafts in prototypes.ts.

const RED = "#e50914";
const MUTED = "text-[#a3a3a3]";
const CARD = "bg-[#1c1c1c]";

type Item = { label: string; value: string; detail?: string };
const sentences = (t?: string) => (t ?? "").split(/(?<=\.)\s+/).filter(Boolean);

function Tile({ tone, className = "" }: { tone: number; className?: string }) {
  const bgs = [
    "linear-gradient(160deg,#3b5a6b,#0d1216)",
    "linear-gradient(160deg,#5e548e,#120f1d)",
    "linear-gradient(160deg,#7a4b34,#120c09)",
    "linear-gradient(160deg,#2f5a4a,#08110d)",
    "linear-gradient(160deg,#8a2a2a,#140606)",
  ];
  return (
    <span aria-hidden="true" className={`relative block overflow-hidden ${className}`} style={{ background: bgs[tone % bgs.length] }}>
      <span className="absolute -bottom-[30%] left-[20%] h-[70%] w-[60%] rounded-full bg-black/35" />
    </span>
  );
}

function Kicker({ children, color = "#a3a3a3" }: { children: React.ReactNode; color?: string }) {
  return (
    <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em]" style={{ color }}>
      {children}
    </p>
  );
}

function Btn({ children, onClick, light = true }: { children: React.ReactNode; onClick?: () => void; light?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative z-30 flex h-[2.4rem] flex-1 items-center justify-center rounded-[0.4rem] text-[0.78rem] font-semibold ${
        light ? "bg-white text-black hover:bg-white/90" : "bg-white/15 text-white hover:bg-white/25"
      }`}
    >
      {children}
    </button>
  );
}

// ---- Now: the Recap story ------------------------------------------------------------

const CARD_BG = [
  "linear-gradient(170deg,#c40812 0%,#6e050b 60%,#2a0204 100%)",
  "linear-gradient(170deg,#1d1d1f 0%,#121212 100%)",
  "linear-gradient(170deg,#1b2a36 0%,#0e1419 100%)",
  "linear-gradient(170deg,#2c1f3d 0%,#120d19 100%)",
  "linear-gradient(170deg,#141414 0%,#0a0a0a 100%)",
];

function Story({ concept, st, step, go }: { concept: Concept; st: RecapStage; step: number; go: (n: number) => void }) {
  const items: Item[] = concept.sampleData?.items ?? [];
  const n = st.steps[0].length;
  const c = st.chart;
  const it = items[Math.min(step, items.length - 1)];
  const d = sentences(it?.detail);

  return (
    <div className="absolute inset-0" style={{ background: CARD_BG[step % CARD_BG.length] }}>
      <div className="absolute inset-x-[0.9rem] top-[2.45rem] z-30 flex gap-[0.2rem]" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className="h-[0.14rem] flex-1 rounded-full" style={{ background: i <= step ? "#fff" : "rgba(255,255,255,0.28)" }} />
        ))}
      </div>

      {/* Tap zones, like a story: left goes back, right goes forward. */}
      {step < n - 1 && (
        <div className="absolute inset-0 z-20 flex">
          <button type="button" aria-label="Previous card" disabled={step === 0} onClick={() => go(step - 1)} className="h-full w-1/3 focus:outline-none" />
          <button type="button" aria-label="Next card" onClick={() => go(step + 1)} className="h-full w-2/3 focus:outline-none" />
        </div>
      )}

      <div className={`proto-in absolute inset-x-0 bottom-[1.4rem] top-[3.6rem] flex flex-col px-[1.1rem] ${step < 4 ? "justify-center pb-[1.5rem]" : ""}`}>
        {step === 0 && it && (
          <>
            <Kicker color="rgba(255,255,255,0.75)">{it.label}</Kicker>
            <p className="mt-[0.4rem] text-[3.1rem] font-extrabold leading-[0.95] tracking-[-0.045em]">{it.value}</p>
            <p className="mt-[0.4rem] text-[0.82rem] text-white/85">{d[0]}</p>
            <div className="mt-[1.4rem] rounded-[0.7rem] bg-black/25 p-[0.8rem]">
              <div className="flex h-[3.4rem] items-end gap-[0.3rem]" aria-hidden="true">
                {c.weekdayShare.map((h, i) => (
                  <span key={i} className="flex-1 rounded-[0.15rem]" style={{ height: `${h * 100}%`, background: h === 1 ? "#fff" : "rgba(255,255,255,0.3)" }} />
                ))}
              </div>
              <div className="mt-[0.25rem] flex gap-[0.3rem] text-center text-[0.52rem] text-white/60" aria-hidden="true">
                {c.weekdays.map((w, i) => (
                  <span key={i} className={`flex-1 ${c.weekdayShare[i] === 1 ? "font-bold text-white" : ""}`}>
                    {w}
                  </span>
                ))}
              </div>
              <p className="mt-[0.45rem] text-[0.72rem] font-semibold">{d[2]}</p>
              <div className="mt-[0.7rem] flex gap-[0.2rem]" aria-hidden="true">
                {Array.from({ length: c.streak }, (_, i) => (
                  <span key={i} className="h-[0.55rem] flex-1 rounded-[0.12rem] bg-white" />
                ))}
              </div>
              <p className="mt-[0.4rem] text-[0.72rem] text-white/85">{d[1]}</p>
            </div>
          </>
        )}

        {step === 1 && it && (
          <>
            <Kicker color={RED}>{it.label}</Kicker>
            <p className="mt-[0.4rem] text-[2.3rem] font-extrabold leading-[0.95] tracking-[-0.045em]">{it.value}</p>
            <div className="mt-[1.4rem] flex items-center gap-[0.9rem]">
              <svg viewBox="0 0 64 64" className="h-[4.6rem] w-[4.6rem] shrink-0" aria-hidden="true">
                <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
                <circle
                  cx="32"
                  cy="32"
                  r="27"
                  fill="none"
                  stroke={RED}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${(2 * Math.PI * 27 * c.finished) / c.started} 999`}
                  transform="rotate(-90 32 32)"
                />
                <text x="32" y="36" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" fontFamily="inherit">
                  {c.finished}/{c.started}
                </text>
              </svg>
              <p className="text-[0.78rem] leading-snug text-white/85">{d[0]}</p>
            </div>
            <div className={`mt-[1.2rem] rounded-[0.7rem] ${CARD} p-[0.8rem]`}>
              <p className="text-[0.76rem] font-semibold leading-snug">{d[1]}</p>
            </div>
          </>
        )}

        {step === 2 && it && (
          <>
            <Kicker color="rgba(255,255,255,0.7)">{it.label}</Kicker>
            <ol className="mt-[0.7rem] space-y-[0.5rem]">
              {it.value.split(/,\s*/).map((show, i) => (
                <li key={show} className="flex items-center gap-[0.65rem]">
                  <span className="w-[1.1rem] text-[1.4rem] font-extrabold leading-none tracking-[-0.04em]">{i + 1}</span>
                  <Tile tone={i} className="h-[3.1rem] w-[2.1rem] shrink-0 rounded-[0.3rem]" />
                  <span className="text-[0.92rem] font-bold leading-tight">{show}</span>
                </li>
              ))}
            </ol>
            <div className="mt-[1.2rem] space-y-[0.45rem]">
              {d.map((x) => (
                <p key={x} className="rounded-[0.6rem] bg-white/[0.07] px-[0.75rem] py-[0.55rem] text-[0.72rem] leading-snug text-white/90">
                  {x}
                </p>
              ))}
            </div>
          </>
        )}

        {step === 3 && it && (
          <>
            <Kicker color="rgba(255,255,255,0.7)">{it.label}</Kicker>
            <p className="mt-[0.4rem] text-[3.1rem] font-extrabold leading-[0.95] tracking-[-0.045em]">{it.value}</p>
            <p className="mt-[0.4rem] text-[0.8rem] leading-snug text-white/85">{d[0]}</p>
            <div className="mt-[1rem] flex items-center gap-[0.35rem]" aria-hidden="true">
              {Array.from({ length: c.languages }, (_, i) => (
                <span key={i} className="h-[1.4rem] w-[1.4rem] rounded-full border-[0.12rem] border-white/70 bg-white/10" />
              ))}
            </div>
            <p className="mt-[0.4rem] text-[0.74rem] text-white/85">{d[1]}</p>
            <div className={`mt-[1.2rem] flex items-center gap-[0.7rem] rounded-[0.7rem] ${CARD} p-[0.6rem]`}>
              <Tile tone={1} className="h-[2.6rem] w-[4.2rem] shrink-0 rounded-[0.35rem]" />
              <p className="text-[0.72rem] leading-snug">{d[2]}</p>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className="rounded-[0.9rem] p-[0.95rem]" style={{ background: "linear-gradient(160deg,#c40812,#5b0409)" }}>
              <p className="text-[1.05rem] font-extrabold tracking-[-0.03em]">{concept.title}</p>
              <dl className="mt-[0.6rem] space-y-[0.5rem]">
                {items.map((x) => (
                  <div key={x.label}>
                    <dt className="text-[0.5rem] font-semibold uppercase tracking-[0.12em] text-white/70">{x.label}</dt>
                    <dd className="text-[0.82rem] font-bold leading-tight">{x.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-auto flex gap-[0.45rem]">
              <Btn>{st.labels.share}</Btn>
              <Btn light={false} onClick={() => go(0)}>
                {st.labels.watchAgain}
              </Btn>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ---- Next: Community -----------------------------------------------------------------

function Lock() {
  return (
    <svg viewBox="0 0 16 16" className="h-[0.7rem] w-[0.7rem]" aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" />
      <path d="M5.2 7V5.2a2.8 2.8 0 0 1 5.6 0V7" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function Rooms({ cs, st, go }: { cs: CommunitySample; st: RecapStage; go: (n: number) => void }) {
  const [nudge, setNudge] = useState<number | null>(null);
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[0.9rem] pb-[1.2rem] pt-[0.5rem]">
      <div className="flex items-center gap-[0.65rem]">
        <Tile tone={0} className="h-[3.3rem] w-[2.3rem] shrink-0 rounded-[0.3rem]" />
        <span>
          <span className="block text-[1rem] font-bold tracking-[-0.02em]">{cs.show}</span>
          <span className={`block text-[0.66rem] ${MUTED}`}>{cs.season}</span>
        </span>
      </div>
      <p className="mt-[0.8rem] text-[0.82rem] font-bold">Episode rooms</p>
      <ul className="mt-[0.35rem] divide-y divide-white/[0.07]">
        {Array.from({ length: cs.episodes }, (_, i) => i + 1).map((ep) => {
          const open = ep <= cs.watchedThrough;
          return (
            <li key={ep}>
              <button
                type="button"
                onClick={() => (open ? go(1) : setNudge(ep))}
                className="flex w-full items-center gap-[0.6rem] py-[0.36rem] text-left hover:bg-white/[0.04]"
              >
                <Tile tone={ep} className={`h-[1.5rem] w-[2.4rem] shrink-0 rounded-[0.2rem] ${open ? "" : "opacity-40"}`} />
                <span className={`flex-1 text-[0.74rem] font-medium ${open ? "" : "text-white/50"}`}>
                  {st.labels.episode} {ep}
                </span>
                {open ? (
                  <span className="text-[0.62rem] font-semibold" style={{ color: ep === cs.room.episode ? "#fff" : "#a3a3a3" }}>
                    {st.labels.roomOpen}
                  </span>
                ) : (
                  <span className="flex items-center gap-[0.25rem] text-[0.62rem] text-white/45">
                    <Lock />
                    {st.labels.locked}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {nudge !== null && (
        <p role="status" className="proto-in mt-auto rounded-[0.5rem] bg-white px-[0.75rem] py-[0.55rem] text-[0.72rem] font-semibold text-black">
          {st.labels.lockedNudge.replace("{n}", String(nudge))}
        </p>
      )}
    </div>
  );
}

function Room({ cs, st, go }: { cs: CommunitySample; st: RecapStage; go: (n: number) => void }) {
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col pb-[1.2rem]">
      <div className="flex items-center gap-[0.5rem] border-b border-white/10 px-[0.9rem] pb-[0.55rem] pt-[0.3rem]">
        <button type="button" onClick={() => go(0)} aria-label="Back" className="grid h-[1.6rem] w-[1.6rem] place-items-center rounded-full hover:bg-white/10">
          <svg viewBox="0 0 16 16" className="h-[0.8rem] w-[0.8rem]" aria-hidden="true">
            <path d="M10 3 5 8l5 5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span>
          <span className="block text-[0.82rem] font-bold">
            {st.labels.episode} {cs.room.episode}
          </span>
          <span className={`block text-[0.6rem] ${MUTED}`}>
            {cs.show} · {cs.season}
          </span>
        </span>
      </div>
      <ul className="flex-1 space-y-[0.75rem] overflow-hidden px-[0.9rem] pt-[0.8rem]">
        {cs.room.comments.map((m, i) => (
          <li key={m.name} className="flex gap-[0.55rem]">
            <span
              aria-hidden="true"
              className="grid h-[1.6rem] w-[1.6rem] shrink-0 place-items-center rounded-[0.3rem] text-[0.62rem] font-bold"
              style={{ background: ["#b3261e", "#3d5a80", "#5e548e"][i % 3] }}
            >
              {m.name[0]}
            </span>
            <span>
              <span className="block text-[0.68rem] font-semibold">{m.name}</span>
              <span className="mt-[0.1rem] block text-[0.72rem] leading-snug text-white/85">{m.text}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mx-[0.9rem] rounded-full bg-[#262626] px-[0.85rem] py-[0.55rem] text-[0.7rem] text-white/50">Add to the conversation</div>
    </div>
  );
}

function Matching({ cs, st }: { cs: CommunitySample; st: RecapStage }) {
  const [on, setOn] = useState(false);
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[0.9rem] pb-[1.2rem] pt-[0.7rem]">
      <div className={`flex items-center justify-between gap-[0.6rem] rounded-[0.7rem] ${CARD} px-[0.8rem] py-[0.7rem]`}>
        <span>
          <span id="tm-label" className="block text-[0.82rem] font-bold">
            Taste matching
          </span>
          <span className={`block text-[0.68rem] leading-snug ${MUTED}`}>Find people who loved the same shows.</span>
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-labelledby="tm-label"
          onClick={() => setOn((v) => !v)}
          className="relative h-[1.35rem] w-[2.3rem] shrink-0 rounded-full transition-colors motion-reduce:transition-none"
          style={{ background: on ? RED : "#4a4a4a" }}
        >
          <span
            aria-hidden="true"
            className={`absolute top-[0.125rem] h-[1.1rem] w-[1.1rem] rounded-full bg-white transition-[left] motion-reduce:transition-none ${on ? "left-[1.075rem]" : "left-[0.125rem]"}`}
          />
        </button>
      </div>
      {on && (
        <ul className="proto-in mt-[0.8rem] space-y-[0.45rem]">
          {cs.matching.people.map((p, i) => (
            <li key={p.name} className={`flex items-center gap-[0.6rem] rounded-[0.6rem] ${CARD} px-[0.7rem] py-[0.55rem]`}>
              <span
                aria-hidden="true"
                className="grid h-[1.8rem] w-[1.8rem] shrink-0 place-items-center rounded-[0.35rem] text-[0.62rem] font-bold"
                style={{ background: ["#b3261e", "#3d5a80", "#5e548e"][i % 3] }}
              >
                {p.initials}
              </span>
              <span className="min-w-0">
                <span className="block text-[0.76rem] font-semibold">{p.name}</span>
                <span className={`block text-[0.64rem] leading-snug ${MUTED}`}>
                  {st.labels.alsoFinished}: {p.alsoFinished}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ---- Later: Play -------------------------------------------------------------------

function PlayIntro({ ps, go }: { ps: PlaySample; go: (n: number) => void }) {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-[50%]">
        <Tile tone={1} className="h-full" />
      </div>
      <div className="proto-in absolute inset-x-0 bottom-0 flex flex-col px-[1rem] pb-[1.3rem] pt-[0.9rem]">
        <Kicker color={RED}>Play</Kicker>
        <p className="mt-[0.35rem] text-[1.45rem] font-extrabold leading-[1.05] tracking-[-0.035em]">{ps.title}</p>
        <p className={`mt-[0.45rem] text-[0.76rem] ${MUTED}`}>{ps.questions.length} questions. One card to share.</p>
        <div className="mt-[1rem] flex">
          <Btn onClick={() => go(1)}>Start</Btn>
        </div>
      </div>
    </>
  );
}

function PlayQuiz({ ps, go, onDone }: { ps: PlaySample; go: (n: number) => void; onDone: (r: number) => void }) {
  const [q, setQ] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [chosen, setChosen] = useState<number | null>(null);
  const cur = ps.questions[q];
  const pick = (i: number) => {
    if (chosen !== null) return;
    setChosen(i);
    const next = [...picks, cur.options[i].result];
    window.setTimeout(() => {
      if (q < ps.questions.length - 1) {
        setPicks(next);
        setQ(q + 1);
        setChosen(null);
      } else {
        const counts = ps.results.map((_, r) => next.filter((x) => x === r).length);
        onDone(counts.indexOf(Math.max(...counts)));
        go(2);
      }
    }, 350);
  };
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[1rem] pb-[1.3rem] pt-[0.7rem]">
      <div className="flex gap-[0.25rem]" aria-hidden="true">
        {ps.questions.map((_, i) => (
          <span key={i} className="h-[0.16rem] flex-1 rounded-full" style={{ background: i <= q ? RED : "rgba(255,255,255,0.18)" }} />
        ))}
      </div>
      <p className={`mt-[0.5rem] text-[0.64rem] ${MUTED}`}>
        Question {q + 1} of {ps.questions.length}
      </p>
      <p key={q} className="proto-in mt-[1.2rem] text-[1.35rem] font-extrabold leading-[1.1] tracking-[-0.03em]">
        {cur.q}
      </p>
      <div className="mt-[1rem] space-y-[0.45rem]">
        {cur.options.map((o, i) => (
          <button
            key={o.text}
            type="button"
            onClick={() => pick(i)}
            className={`flex min-h-[2.5rem] w-full items-center rounded-[0.5rem] px-[0.8rem] py-[0.5rem] text-left text-[0.78rem] font-semibold transition-colors motion-reduce:transition-none ${
              chosen === i ? "bg-white text-black" : "bg-[#1f1f1f] hover:bg-[#2a2a2a]"
            }`}
          >
            {o.text}
          </button>
        ))}
      </div>
    </div>
  );
}

function PlayResult({ ps, result, go }: { ps: PlaySample; result: number; go: (n: number) => void }) {
  const r = ps.results[result] ?? ps.results[0];
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[1rem] pb-[1.3rem] pt-[0.8rem]">
      <div className="overflow-hidden rounded-[0.9rem] bg-[#1c1c1c]">
        <Tile tone={result + 1} className="h-[9rem]" />
        <div className="p-[0.9rem]">
          <Kicker color={RED}>You are</Kicker>
          <p className="mt-[0.25rem] text-[1.45rem] font-extrabold leading-[1.05] tracking-[-0.035em]">{r.name}</p>
          <p className={`mt-[0.35rem] text-[0.76rem] leading-snug ${MUTED}`}>{r.line}</p>
        </div>
      </div>
      <div className="mt-auto flex gap-[0.45rem]">
        <Btn>Share card</Btn>
        <Btn light={false} onClick={() => go(0)}>
          Play again
        </Btn>
      </div>
    </div>
  );
}

// ---- The suite --------------------------------------------------------------------

export function RecapSuitePrototype({
  concept,
  stage,
  community,
  play,
}: {
  concept: Concept;
  stage: RecapStage;
  community?: CommunitySample;
  play?: PlaySample;
}) {
  const phases = (concept.roadmap ?? []).slice(0, 3);
  const parts = [
    { key: "now", phase: phases[0], steps: stage.steps[0] },
    ...(community && phases[1] ? [{ key: "next", phase: phases[1], steps: stage.steps[1] }] : []),
    ...(play && phases[2] ? [{ key: "later", phase: phases[2], steps: stage.steps[2] }] : []),
  ].filter((p) => p.phase);
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const go = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => screenRef.current?.focus());
  };
  const part = parts[tab];
  if (!part) return null;

  const tabs = parts.map((p) => ({
    label: `${p.phase!.phase}: ${p.phase!.name}`,
    kicker: p.phase!.phase,
    name: p.phase!.name,
    value: p.phase!.userValue,
    steps: p.steps,
  }));

  return (
    <PrototypeStage
      id="recap"
      tabs={tabs}
      tab={tab}
      step={step}
      onTab={(i) => {
        setTab(i);
        setStep(0);
      }}
      onStep={setStep}
      tablistLabel="Roadmap phase"
      screenLabel={part.steps[step]?.caption ?? part.phase!.name}
      dark
      screenRef={screenRef}
    >
      <StatusBar label={stage.labels.sample} onDark />
      {part.key === "now" && <Story concept={concept} st={stage} step={step} go={go} />}
      {part.key === "next" && community && step === 0 && <Rooms cs={community} st={stage} go={go} />}
      {part.key === "next" && community && step === 1 && <Room cs={community} st={stage} go={go} />}
      {part.key === "next" && community && step === 2 && <Matching cs={community} st={stage} />}
      {part.key === "later" && play && step === 0 && <PlayIntro ps={play} go={go} />}
      {part.key === "later" && play && step === 1 && <PlayQuiz ps={play} go={go} onDone={setResult} />}
      {part.key === "later" && play && step === 2 && <PlayResult ps={play} result={result} go={go} />}
      <HomeIndicator onDark />
    </PrototypeStage>
  );
}
