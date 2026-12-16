"use client";

import { useEffect, useRef, useState } from "react";
import type { Concept } from "@/content/types";
import type { LearnSample } from "@/content/prototypes";
import { HomeIndicator, PrototypeStage, StatusBar } from "./PrototypeStage";

// Netflix & Learn ("learn-story"), redesigned 2026-12-16 on the shared PrototypeStage.
// One tab per roadmap phase, each a short flow of real screens: a portrait player with a
// word sheet (Phase 1), a warm-up quiz before the next episode (Phase 2), a show label and
// title page that nudge you to Spanish subtitles (Phase 3), and the household's week plus
// badges (Phase 4). Dark streaming-app look without copying Netflix: no logo, no real
// titles or artwork (abstract scene art and a placeholder show name instead). One accent,
// red, for switched words and progress. Everything inside the phone is in rem for PhoneFit.

const RED = "#e50914";
const MUTED = "text-[#a3a3a3]"; // ~8:1 on #101010
const CARD = "bg-[#1c1c1c]";

type Props = { s: LearnSample; go: (step: number) => void; step: number };

// ---- Shared bits ----------------------------------------------------------------

// Abstract stand-in for a frame of the show. Deliberately not a still from anything real.
function Scene({ tone = 0, className = "" }: { tone?: number; className?: string }) {
  const bgs = [
    "radial-gradient(120% 90% at 20% 20%,#3b5a6b 0%,#1d2a33 55%,#0d1216 100%)",
    "radial-gradient(120% 90% at 80% 25%,#7a4b34 0%,#35231b 55%,#120c09 100%)",
    "radial-gradient(120% 90% at 30% 70%,#40355f 0%,#1f1a30 55%,#0c0a13 100%)",
    "radial-gradient(120% 90% at 70% 60%,#2f5a4a 0%,#173027 55%,#08110d 100%)",
  ];
  return (
    <div aria-hidden="true" className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`} style={{ background: bgs[tone % bgs.length] }}>
      <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <g fill="#000" opacity="0.35">
          <ellipse cx="52" cy="96" rx="18" ry="34" />
          <circle cx="52" cy="50" r="9" />
          <ellipse cx="108" cy="100" rx="20" ry="36" />
          <circle cx="108" cy="52" r="10" />
        </g>
        <rect x="118" y="10" width="26" height="34" rx="2" fill="#fff" opacity="0.06" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
    </div>
  );
}

// Renders a line with [bracketed] words as switched words. Optionally tappable.
function Line({
  text,
  active,
  onWord,
  className = "",
}: {
  text: string;
  active?: string | null;
  onWord?: (w: string) => void;
  className?: string;
}) {
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <p className={className}>
      {parts.map((p, i) => {
        if (!p.startsWith("[")) return <span key={i}>{p}</span>;
        const w = p.slice(1, -1);
        const on = active?.toLowerCase() === w.toLowerCase();
        const style = { textDecorationColor: RED };
        return onWord ? (
          <button
            key={i}
            type="button"
            onClick={() => onWord(w)}
            aria-pressed={on}
            className={`rounded-[0.2rem] underline decoration-[0.12rem] underline-offset-[0.2rem] ${on ? "bg-white/15" : ""}`}
            style={style}
          >
            {w}
          </button>
        ) : (
          <span key={i} className="underline decoration-[0.12rem] underline-offset-[0.2rem]" style={style}>
            {w}
          </span>
        );
      })}
    </p>
  );
}

function Primary({ children, onClick, light = true }: { children: React.ReactNode; onClick?: () => void; light?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-[2.45rem] w-full items-center justify-center gap-[0.35rem] rounded-[0.4rem] text-[0.78rem] font-semibold ${
        light ? "bg-white text-black hover:bg-white/90" : "bg-[#2a2a2a] text-white hover:bg-[#333]"
      }`}
    >
      {children}
    </button>
  );
}

function PlayGlyph({ dark = true }: { dark?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className="h-[0.7rem] w-[0.7rem]" aria-hidden="true">
      <path d="M4 2.5v11l9-5.5z" fill={dark ? "#000" : "#fff"} />
    </svg>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className={`text-[0.56rem] font-semibold uppercase tracking-[0.14em] ${MUTED}`}>{children}</p>;
}

// ---- Phase 1: player with switched subtitles ------------------------------------

function Player({ s, step, go }: Props) {
  const stop = s.subtitles[Math.min(step, s.subtitles.length - 1)];
  const [word, setWord] = useState<string | null>(stop.newWords[0]?.word ?? null);
  const max = s.subtitles[s.subtitles.length - 1].wordsKnown;
  const pct = Math.round((stop.wordsKnown / Math.max(max, 100)) * 100);
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col">
      <div className="relative aspect-video w-full">
        <Scene tone={step} className="absolute inset-0" />
        <Line
          text={stop.learning}
          active={word}
          onWord={setWord}
          className="absolute inset-x-[0.6rem] bottom-[0.9rem] text-center text-[0.8rem] font-semibold leading-snug text-white [text-shadow:0_0.06rem_0.3rem_rgba(0,0,0,0.9)]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[0.18rem] bg-white/25" aria-hidden="true">
          <div className="h-full" style={{ width: `${30 + step * 25}%`, background: RED }} />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-[0.9rem] pb-[1.2rem] pt-[0.75rem]">
        <p className="text-[0.95rem] font-bold tracking-[-0.02em]">{s.labels.show}</p>
        <p className={`mt-[0.1rem] flex items-center gap-[0.4rem] text-[0.66rem] ${MUTED}`}>
          <span>Episode {stop.episode}</span>
          <span className="rounded-full border border-white/25 px-[0.4rem] py-[0.02rem] text-[0.56rem] text-white/85">{s.labels.learning}</span>
        </p>

        <div className={`mt-[0.75rem] rounded-[0.6rem] ${CARD} px-[0.75rem] py-[0.55rem]`}>
          <Kicker>{s.labels.newInScene}</Kicker>
          <ul className="mt-[0.3rem]">
            {stop.newWords.map((w) => {
              const on = word?.toLowerCase() === w.word.toLowerCase();
              return (
                <li key={w.word}>
                  <button
                    type="button"
                    onClick={() => setWord(w.word)}
                    aria-pressed={on}
                    className={`-mx-[0.35rem] flex w-[calc(100%+0.7rem)] items-baseline justify-between rounded-[0.35rem] px-[0.35rem] py-[0.28rem] text-left ${
                      on ? "bg-white/10" : "hover:bg-white/5"
                    }`}
                  >
                    <span className="text-[0.78rem] font-semibold underline decoration-[0.1rem] underline-offset-[0.18rem]" style={{ textDecorationColor: RED }}>
                      {w.word}
                    </span>
                    <span className={`text-[0.7rem] ${MUTED}`}>{w.meaning}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={`mt-[0.55rem] rounded-[0.6rem] ${CARD} px-[0.75rem] py-[0.6rem]`}>
          <p className="flex items-baseline gap-[0.35rem]">
            <span className="text-[1.45rem] font-bold leading-none tracking-[-0.04em]">{stop.wordsKnown}</span>
            <span className={`text-[0.66rem] ${MUTED}`}>{s.labels.wordsKnown}</span>
          </p>
          <div className="relative mt-[0.55rem] h-[0.22rem] rounded-full bg-white/15" aria-hidden="true">
            <div className="h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${pct}%`, background: RED }} />
          </div>
          <div className={`mt-[0.3rem] flex justify-between text-[0.54rem] ${MUTED}`} aria-hidden="true">
            {s.subtitles.map((x, i) => (
              <span key={x.episode} className={i === step ? "font-semibold text-white" : ""}>
                Ep {x.episode}
              </span>
            ))}
          </div>
        </div>

        {step < s.subtitles.length - 1 && (
          <div className="mt-auto">
            <Primary onClick={() => go(step + 1)}>
              <PlayGlyph />
              {s.labels.nextEpisode}
            </Primary>
          </div>
        )}
      </div>
    </div>
  );
}

// ---- Phase 2: the warm-up quiz -----------------------------------------------------

function QuizIntro({ s, go }: Props) {
  return (
    <>
      <Scene tone={1} className="absolute inset-x-0 top-0 h-[55%]" />
      <div className="proto-in absolute inset-x-0 bottom-0 flex flex-col px-[0.9rem] pb-[1.3rem] pt-[0.9rem]">
        <Kicker>Before Episode {s.quiz.beforeEpisode}</Kicker>
        <p className="mt-[0.3rem] text-[1.2rem] font-bold leading-[1.15] tracking-[-0.025em]">{s.labels.quizLength}</p>
        <div className="mt-[0.9rem] space-y-[0.45rem]">
          <Primary onClick={() => go(1)}>{s.labels.start}</Primary>
          <Primary light={false} onClick={() => go(2)}>
            {s.labels.skip}
          </Primary>
        </div>
      </div>
    </>
  );
}

function Quiz({ s, go }: Props) {
  const [q, setQ] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const qs = s.quiz.questions;
  const cur = qs[q];
  const answered = picked !== null;
  const next = () => {
    if (q < qs.length - 1) {
      setQ(q + 1);
      setPicked(null);
    } else go(2);
  };
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[0.9rem] pb-[1.3rem] pt-[0.7rem]">
      <div className="flex items-center justify-between">
        <span className={`text-[0.64rem] ${MUTED}`}>
          {q + 1} of {qs.length}
        </span>
        <button type="button" onClick={() => go(2)} className={`text-[0.66rem] font-semibold ${MUTED} hover:text-white`}>
          {s.labels.skip}
        </button>
      </div>
      <div className="mt-[0.4rem] flex gap-[0.25rem]" aria-hidden="true">
        {qs.map((_, i) => (
          <span key={i} className="h-[0.16rem] flex-1 rounded-full" style={{ background: i <= q ? RED : "rgba(255,255,255,0.18)" }} />
        ))}
      </div>
      <p className="mt-[1.6rem] text-[1.3rem] font-bold leading-[1.15] tracking-[-0.025em]">
        What does{" "}
        <span className="underline decoration-[0.14rem] underline-offset-[0.25rem]" style={{ textDecorationColor: RED }}>
          {cur.word}
        </span>{" "}
        mean?
      </p>
      <div className="mt-[1rem] space-y-[0.45rem]" role="group" aria-label={`Answers for ${cur.word}`}>
        {cur.options.map((o, i) => {
          const isAnswer = i === cur.answer;
          const state = !answered ? "idle" : isAnswer ? "right" : i === picked ? "wrong" : "dim";
          return (
            <button
              key={o}
              type="button"
              disabled={answered}
              onClick={() => setPicked(i)}
              className={`flex h-[2.5rem] w-full items-center justify-between rounded-[0.5rem] px-[0.8rem] text-left text-[0.8rem] font-semibold transition-colors motion-reduce:transition-none ${
                state === "idle"
                  ? "bg-[#1f1f1f] hover:bg-[#2a2a2a]"
                  : state === "right"
                    ? "bg-white text-black"
                    : state === "wrong"
                      ? "bg-[#1f1f1f] text-white shadow-[inset_0_0_0_0.09rem_#e50914]"
                      : "bg-[#1a1a1a] text-white/40"
              }`}
            >
              {o}
              {state === "right" && (
                <svg viewBox="0 0 16 16" className="h-[0.8rem] w-[0.8rem]" aria-label={s.labels.correct}>
                  <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-auto">{answered && <Primary onClick={next}>{s.labels.next}</Primary>}</div>
    </div>
  );
}

function QuizDone({ s }: Props) {
  const qs = s.quiz.questions;
  return (
    <>
      <Scene tone={1} className="absolute inset-x-0 top-0 h-[42%]" />
      <div className="proto-in absolute inset-x-0 bottom-0 top-[38%] flex flex-col px-[0.9rem] pb-[1.3rem]">
        <Kicker>Before Episode {s.quiz.beforeEpisode}</Kicker>
        <ul className="mt-[0.5rem] divide-y divide-white/10">
          {qs.map((q) => (
            <li key={q.word} className="flex items-baseline justify-between py-[0.4rem]">
              <span className="text-[0.8rem] font-semibold underline decoration-[0.1rem] underline-offset-[0.18rem]" style={{ textDecorationColor: RED }}>
                {q.word}
              </span>
              <span className={`text-[0.72rem] ${MUTED}`}>{q.options[q.answer]}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto">
          <Primary>
            <PlayGlyph />
            {s.labels.playEpisode}
          </Primary>
        </div>
      </div>
    </>
  );
}

// ---- Phase 3: the "you're ready" nudge --------------------------------------------

function ReadyBadge({ label }: { label: string }) {
  return (
    <span className="rounded-[0.2rem] px-[0.3rem] py-[0.05rem] text-[0.5rem] font-bold uppercase tracking-[0.08em] text-white" style={{ background: RED }}>
      {label}
    </span>
  );
}

function Browse({ s, go }: Props) {
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] px-[0.9rem] pb-[1.3rem] pt-[0.6rem]">
      <Scene tone={2} className="h-[8.5rem] rounded-[0.6rem]" />
      <p className="mt-[1rem] text-[0.82rem] font-bold">{s.labels.continueWatching}</p>
      <div className="mt-[0.45rem] grid grid-cols-3 gap-[0.4rem]">
        {[0, 3, 1].map((tone, i) =>
          i === 0 ? (
            <button
              key={tone}
              type="button"
              onClick={() => go(1)}
              aria-label={`${s.labels.show}, ${s.labels.ready}`}
              className="relative overflow-hidden rounded-[0.4rem] ring-white/0 hover:ring-[0.12rem] hover:ring-white/60"
            >
              <Scene tone={tone} className="aspect-[2/3]" />
              <span className="absolute left-[0.3rem] top-[0.3rem]">
                <ReadyBadge label={s.labels.ready} />
              </span>
              <span className="absolute inset-x-0 bottom-0 h-[0.14rem] bg-white/25">
                <span className="block h-full w-[60%]" style={{ background: RED }} />
              </span>
            </button>
          ) : (
            <Scene key={tone} tone={tone} className="aspect-[2/3] rounded-[0.4rem]" />
          ),
        )}
      </div>
    </div>
  );
}

function TitlePage({ s, go }: Props) {
  return (
    <>
      <Scene tone={0} className="absolute inset-x-0 top-0 h-[40%]" />
      <div className="proto-in absolute inset-x-0 bottom-0 top-[36%] flex flex-col px-[0.9rem] pb-[1.3rem]">
        <p className="text-[1.15rem] font-bold tracking-[-0.025em]">{s.labels.show}</p>
        <p className={`mt-[0.1rem] text-[0.66rem] ${MUTED}`}>{s.labels.learning}</p>
        <div className={`mt-[0.8rem] rounded-[0.6rem] ${CARD} p-[0.75rem]`} style={{ boxShadow: `inset 0.18rem 0 0 ${RED}` }}>
          <p className="text-[0.82rem] font-bold">{s.nudge.label}</p>
          <p className={`mt-[0.15rem] text-[0.72rem] leading-snug ${MUTED}`}>{s.nudge.line}</p>
        </div>
        <div className="mt-auto">
          <Primary onClick={() => go(2)}>
            <PlayGlyph />
            {s.nudge.button}
          </Primary>
        </div>
      </div>
    </>
  );
}

function SpanishOn({ s }: Props) {
  const last = s.subtitles[s.subtitles.length - 1];
  const spanishOnly = last.learning.replace(/[[\]]/g, "");
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col">
      <div className="relative aspect-video w-full">
        <Scene tone={0} className="absolute inset-0" />
        <p className="absolute inset-x-[0.6rem] bottom-[0.9rem] text-center text-[0.8rem] font-semibold leading-snug text-white [text-shadow:0_0.06rem_0.3rem_rgba(0,0,0,0.9)]">
          {spanishOnly}
        </p>
      </div>
      <div className="px-[0.9rem] pt-[0.75rem]">
        <p className="text-[0.95rem] font-bold tracking-[-0.02em]">{s.labels.show}</p>
        <p className="mt-[0.5rem] inline-flex items-center gap-[0.35rem] rounded-full bg-white px-[0.6rem] py-[0.2rem] text-[0.66rem] font-semibold text-black">
          <svg viewBox="0 0 16 16" className="h-[0.7rem] w-[0.7rem]" aria-hidden="true">
            <rect x="1.5" y="3" width="13" height="10" rx="2" fill="none" stroke="#000" strokeWidth="1.5" />
            <path d="M4 9.5h3M8.5 9.5h3.5M4 7h8" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {s.labels.subtitlesOn}
        </p>
        <p className="mt-[0.8rem] flex items-baseline gap-[0.35rem]">
          <span className="text-[1.45rem] font-bold leading-none tracking-[-0.04em]">{last.wordsKnown}</span>
          <span className={`text-[0.66rem] ${MUTED}`}>{s.labels.wordsKnown}</span>
        </p>
      </div>
    </div>
  );
}

// ---- Phase 4: the household's week and badges -------------------------------------

function Household({ s }: Props) {
  const rows = [...s.leaderboard.rows].sort((a, b) => b.words - a.words);
  const top = rows[0]?.words || 1;
  const lead = rows.length > 1 ? s.labels.leads : "";
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[0.9rem] pb-[1.3rem] pt-[0.7rem]">
      <Kicker>{s.labels.netflexers}</Kicker>
      <p className="mt-[0.2rem] text-[1.15rem] font-bold tracking-[-0.025em]">{s.leaderboard.heading}</p>
      <p className={`text-[0.64rem] ${MUTED}`}>
        {s.labels.resetsIn} {s.leaderboard.resetsIn}
      </p>
      <ol className="mt-[0.8rem] space-y-[0.55rem]">
        {rows.map((r, i) => (
          <li key={r.name} className={`flex items-center gap-[0.6rem] rounded-[0.6rem] px-[0.65rem] py-[0.55rem] ${i === 0 ? "bg-[#262626]" : CARD}`}>
            <span className={`w-[0.7rem] text-[0.72rem] font-bold ${i === 0 ? "text-white" : MUTED}`}>{i + 1}</span>
            <span
              aria-hidden="true"
              className="grid h-[1.6rem] w-[1.6rem] shrink-0 place-items-center rounded-[0.3rem] text-[0.66rem] font-bold text-white"
              style={{ background: ["#b3261e", "#3d5a80", "#5e548e"][i % 3] }}
            >
              {r.initial}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between">
                <span className="text-[0.76rem] font-semibold">{r.name}</span>
                <span className="text-[0.7rem] font-semibold">
                  {r.words} <span className={`font-normal ${MUTED}`}>words</span>
                </span>
              </span>
              <span className="mt-[0.3rem] block h-[0.18rem] rounded-full bg-white/10" aria-hidden="true">
                <span className="block h-full rounded-full" style={{ width: `${(r.words / top) * 100}%`, background: i === 0 ? RED : "rgba(255,255,255,0.45)" }} />
              </span>
            </span>
          </li>
        ))}
      </ol>
      {lead && <p className={`mt-[0.7rem] text-[0.7rem] ${MUTED}`}>{lead}</p>}
      <div className="mt-auto">
        <Primary light={false}>{s.labels.invite}</Primary>
      </div>
    </div>
  );
}

function Badges({ s }: Props) {
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[0.9rem] pb-[1.3rem] pt-[0.7rem]">
      <Kicker>{s.labels.netflexers}</Kicker>
      <p className="mt-[0.2rem] text-[1.15rem] font-bold tracking-[-0.025em]">{s.labels.badges}</p>
      <ul className="mt-[0.8rem] space-y-[0.5rem]">
        {s.leaderboard.badges.map((b) => {
          const pct = b.progress ? b.progress.have / b.progress.need : 1;
          const r = 13;
          const c = 2 * Math.PI * r;
          return (
            <li key={b.name} className={`flex items-center gap-[0.7rem] rounded-[0.6rem] ${CARD} px-[0.7rem] py-[0.6rem]`}>
              <svg viewBox="0 0 32 32" className="h-[2rem] w-[2rem] shrink-0" aria-hidden="true">
                <circle cx="16" cy="16" r={r} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="3" />
                <circle
                  cx="16"
                  cy="16"
                  r={r}
                  fill="none"
                  stroke={b.earned ? RED : "rgba(255,255,255,0.7)"}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${c * pct} ${c}`}
                  transform="rotate(-90 16 16)"
                />
                {b.earned ? (
                  <path d="M11 16.5 14.5 20 21 12.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <text x="16" y="19" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff" fontFamily="inherit">
                    {Math.round(pct * 100)}%
                  </text>
                )}
              </svg>
              <span className="min-w-0">
                <span className="block text-[0.78rem] font-semibold">{b.name}</span>
                {b.progress && (
                  <span className={`block text-[0.64rem] ${MUTED}`}>
                    {b.progress.have} of {b.progress.need}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const flows: ((p: Props) => React.ReactNode)[][] = [
  [Player, Player, Player],
  [QuizIntro, Quiz, QuizDone],
  [Browse, TitlePage, SpanishOn],
  [Household, Badges],
];

export function LearnPrototype({ concept, sample }: { concept: Concept; sample: LearnSample }) {
  const roadmap = (concept.roadmap ?? []).slice(0, flows.length);
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const phase = roadmap[tab];

  // Keep keyboard focus inside the phone when an in-screen button changes the screen.
  const go = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => screenRef.current?.focus());
  };
  useEffect(() => setStep(0), [tab]);

  if (!phase) return null;

  const tabs = roadmap.map((r, i) => ({
    label: r.phase,
    kicker: r.phase,
    name: r.name,
    value: r.userValue,
    steps: sample.steps[i] ?? [],
  }));
  const Screen = flows[tab][Math.min(step, flows[tab].length - 1)];
  const cap = sample.steps[tab]?.[step]?.caption ?? phase.name;

  return (
    <PrototypeStage
      id="learn"
      tabs={tabs}
      tab={tab}
      step={step}
      onTab={setTab}
      onStep={setStep}
      tablistLabel="Roadmap phases"
      screenLabel={cap}
      description={phase.mockup ? `Example screen: ${phase.mockup}` : undefined}
      dark
      screenRef={screenRef}
    >
      <StatusBar label={sample.labels.sample} onDark />
      <Screen s={sample} go={go} step={step} />
      <HomeIndicator onDark />
    </PrototypeStage>
  );
}
