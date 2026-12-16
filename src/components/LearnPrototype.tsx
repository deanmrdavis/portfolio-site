"use client";

import { useEffect, useRef, useState } from "react";
import type { Concept } from "@/content/types";
import type { LearnSample } from "@/content/prototypes";
import { PhoneFit, phoneFrameClass } from "./Phone";

// Netflix & Learn ("learn-story"): one phone screen per roadmap feature, in roadmap
// order, so each screen lines up with a roadmap card. Dark, cinematic frames in black
// and white with one red accent. All names, numbers, lines and quiz content are sample.

const RED = "#E50914";


function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return reduce;
}

// Counts from the previous value to the new one. Jumps straight there with reduced motion.
function useCountUp(target: number, animate: boolean, ms = 900, from?: number) {
  const [value, setValue] = useState(from ?? target);
  const start = useRef(from ?? target);
  useEffect(() => {
    if (!animate) {
      setValue(target);
      start.current = target;
      return;
    }
    const a = start.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const eased = 1 - Math.pow(1 - k, 3);
      setValue(Math.round(a + (target - a) * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
      else start.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, animate, ms]);
  return value;
}

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

// "[word]" segments render as switched words, underlined in red.
function Line({ text, highlight }: { text: string; highlight: boolean }) {
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <span
            key={i}
            className={highlight ? "underline decoration-[#E50914] decoration-2 underline-offset-[5px]" : ""}
          >
            {p.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

function Sample() {
  return (
    <span className="rounded-full border border-white/25 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-white/70">
      Sample
    </span>
  );
}

// 1. Subtitles that switch as you learn. Plays through the show on its own: a different
// line from a later episode at each stop, more words switched, and the meaning of each
// newly switched word as it appears. Stops crossfade instead of cutting, and a playback
// bar under the player shows the episode running.
const STOP_MS = 4500;
// Fade-through: the outgoing stop fades out fast, then the incoming one fades in, so two
// lines are never on screen at once.
const FADE = "transition-opacity ease-out motion-reduce:transition-none";
const fadeState = (on: boolean) => (on ? "opacity-100 duration-300 delay-[220ms]" : "opacity-0 duration-200");

function SubtitlesScreen({ sample }: { sample: LearnSample }) {
  const stops = sample.subtitles;
  const last = stops.length - 1;
  const maxEp = stops[last].episode;
  const reduce = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0); // bumps on Replay so the counter restarts cleanly
  const stop = stops[step];
  const running = !reduce && playing && inView && step < last;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((n) => n + 1), STOP_MS);
    return () => clearTimeout(t);
  }, [running, step]);

  const replay = () => {
    setCycle((c) => c + 1);
    setStep(0);
    setPlaying(true);
  };
  const atEnd = step >= last;
  const control = reduce
    ? atEnd
      ? { label: "Start over", act: replay }
      : { label: "Next episode", act: () => setStep(step + 1) }
    : atEnd
      ? { label: "Replay", act: replay }
      : playing
        ? { label: "Pause", act: () => setPlaying(false) }
        : { label: "Play", act: () => setPlaying(true) };

  return (
    <div ref={ref} className="absolute inset-0 flex flex-col px-5 pb-6 pt-8">
      <div className="flex items-center justify-between">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em]" style={{ color: RED }}>
          Now playing
        </p>
        <Sample />
      </div>

      <div className="flex flex-1 flex-col justify-center">
        {/* Player: every stop is rendered and crossfaded, so nothing jumps. */}
        <div
          className="relative aspect-video w-full overflow-hidden rounded-xl"
          style={{ background: "radial-gradient(120% 90% at 30% 20%, #3a3a40 0%, #141416 55%, #050505 100%)" }}
        >
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
          {stops.map((st, i) => (
            <div key={st.episode} aria-hidden={i !== step} className={`${FADE} ${fadeState(i === step)}`}>
              <span className="absolute left-3 top-2.5 text-[0.62rem] font-semibold text-white/75">Episode {st.episode}</span>
              <p className="absolute inset-x-2 bottom-4 text-center text-[0.92rem] font-semibold leading-snug text-white">
                <Line text={st.learning} highlight />
              </p>
            </div>
          ))}
          {/* Playback bar for the current episode */}
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15" aria-hidden="true">
            {!reduce && (
              <div
                key={`${cycle}-${step}`}
                className="h-full"
                style={{
                  background: RED,
                  width: atEnd ? "100%" : undefined,
                  animation: atEnd ? undefined : `proto-fill ${STOP_MS}ms linear forwards`,
                  animationPlayState: running ? "running" : "paused",
                }}
              />
            )}
          </div>
        </div>

        {/* Meanings of the words that just switched, crossfaded per stop */}
        <div className="relative mt-3 h-[5.5rem]">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white/50">New words</p>
          {stops.map((st, i) => (
            <ul
              key={st.episode}
              aria-hidden={i !== step}
              className={`absolute inset-x-0 top-5 flex flex-wrap gap-1.5 ${FADE} ${fadeState(i === step)}`}
            >
              {st.newWords.map((w) => (
                <li key={w.word} className="flex items-baseline gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[0.8rem]">
                  <span className="font-bold underline decoration-[#E50914] decoration-2 underline-offset-[4px]">{w.word}</span>
                  <span className="text-white/70">{w.meaning}</span>
                </li>
              ))}
            </ul>
          ))}
          <p className="sr-only" aria-live="polite">
            Episode {stop.episode}. {stop.wordsKnown} words you know. New: {stop.newWords.map((w) => `${w.word}, ${w.meaning}`).join("; ")}.
          </p>
        </div>

        {/* Progress through the show */}
        <div className="mt-1 rounded-2xl bg-white/10 px-4 pb-4 pt-3.5">
          <WordsKnown key={cycle} target={stop.wordsKnown} from={stops[0].wordsKnown} animate={!reduce} />
          <div className="relative mx-1 mt-4 h-1 rounded-full bg-white/15" aria-hidden="true">
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
              style={{ width: `${(stop.episode / maxEp) * 100}%`, background: RED }}
            />
            {stops.map((st, i) => (
              <span
                key={st.episode}
                className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-500"
                style={{
                  left: `${(st.episode / maxEp) * 100}%`,
                  background: i <= step ? RED : "#2a2a2d",
                  borderColor: i <= step ? RED : "rgba(255,255,255,0.35)",
                }}
              />
            ))}
          </div>
          <div className="relative mx-1 mt-2 h-4 text-[0.62rem] text-white/60" aria-hidden="true">
            {stops.map((st, i) => (
              <span
                key={st.episode}
                className={`absolute whitespace-nowrap transition-colors duration-500 ${i === last ? "-translate-x-full" : "-translate-x-1/2"} ${i === step ? "font-semibold text-white" : ""}`}
                style={{ left: `${(st.episode / maxEp) * 100}%` }}
              >
                Ep {st.episode}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={control.act}
          className="mt-3 min-w-[6.5rem] self-center rounded-full bg-white px-5 py-1.5 text-[0.82rem] font-semibold text-[#141414] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {control.label}
        </button>
      </div>
    </div>
  );
}

function WordsKnown({ target, from, animate }: { target: number; from: number; animate: boolean }) {
  const words = useCountUp(target, animate, 900, from);
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-[2rem] font-extrabold leading-none tracking-[-0.04em] tabular-nums">{words}</span>
      <span className="text-[0.8rem] text-white/70">words you know</span>
    </div>
  );
}

// 2. A 20-second word quiz before each episode.
function QuizScreen({ sample }: { sample: LearnSample }) {
  const qs = sample.quiz.questions;
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState<"finished" | "skipped" | null>(null);
  const [score, setScore] = useState(0);
  const q = qs[i];

  const pick = (o: number) => {
    if (picked !== null) return;
    setPicked(o);
    if (o === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (i + 1 >= qs.length) setDone("finished");
    else {
      setI(i + 1);
      setPicked(null);
    }
  };
  const reset = () => {
    setI(0);
    setPicked(null);
    setDone(null);
    setScore(0);
  };

  return (
    <div className="absolute inset-0 flex flex-col px-5 pb-6 pt-8">
      <div className="flex items-center justify-between">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/70">Before Episode {sample.quiz.beforeEpisode}</p>
        {!done && (
          <button type="button" onClick={() => setDone("skipped")} className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-white/80 hover:text-white">
            Skip
          </button>
        )}
      </div>

      {done ? (
        <div key="done" className="proto-in flex flex-1 flex-col justify-center">
          <p className="text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em]">
            {done === "finished" ? `${score} of ${qs.length} right.` : "Skipped."}
          </p>
          <p className="mt-2 text-[0.95rem] text-white/70">Episode {sample.quiz.beforeEpisode} is up next.</p>
          <button type="button" onClick={reset} className="mt-6 self-start rounded-full bg-white px-5 py-2 text-[0.9rem] font-semibold text-[#141414]">
            Try it again
          </button>
        </div>
      ) : (
        <div key={i} className="flex flex-1 flex-col justify-center">
          <div className="flex items-center justify-between">
            <p className="text-[0.72rem] font-semibold text-white/60" aria-live="polite">
              {i + 1} of {qs.length}
            </p>
            <Sample />
          </div>
          <div className="mt-2 flex gap-1" aria-hidden="true">
            {qs.map((_, k) => (
              <span key={k} className="h-[3px] flex-1 rounded-full" style={{ background: k <= i ? RED : "rgba(255,255,255,0.2)" }} />
            ))}
          </div>
          <p className="proto-in mt-5 text-[1.45rem] font-extrabold leading-tight tracking-[-0.03em]">
            What does <span className="underline decoration-[#E50914] decoration-2 underline-offset-[5px]">{q.word}</span> mean?
          </p>
          <div className="mt-5 space-y-2">
            {q.options.map((o, k) => {
              const isAnswer = k === q.answer;
              const isPicked = k === picked;
              const reveal = picked !== null;
              return (
                <button
                  key={o}
                  type="button"
                  onClick={() => pick(k)}
                  aria-disabled={reveal}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-[0.92rem] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                    reveal && isAnswer
                      ? "border-transparent text-white"
                      : reveal && isPicked
                        ? "border-white/60 text-white/70"
                        : "border-white/25 text-white hover:bg-white/10"
                  }`}
                  style={reveal && isAnswer ? { background: RED } : undefined}
                >
                  {o}
                  {reveal && isAnswer && <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em]">Right</span>}
                  {reveal && isPicked && !isAnswer && <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em]">Not quite</span>}
                </button>
              );
            })}
          </div>
          <p className="mt-3 min-h-[1.3em] text-[0.8rem] text-white/70" aria-live="polite">
            {picked === null ? "" : picked === q.answer ? "That's right." : `It means "${q.options[q.answer]}".`}
          </p>
          {picked !== null && (
            <button type="button" onClick={next} className="proto-in mt-2 self-start rounded-full bg-white px-5 py-2 text-[0.9rem] font-semibold text-[#141414]">
              {i + 1 >= qs.length ? "Finish" : "Next question"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// 3. A nudge when you're ready to drop your own subtitles.
function NudgeScreen({ sample }: { sample: LearnSample }) {
  const [started, setStarted] = useState(false);
  return (
    <div className="absolute inset-0 flex flex-col px-5 pb-6 pt-8">
      <div className="flex items-center justify-between">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/70">For you</p>
        <Sample />
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <div
          aria-hidden="true"
          className="aspect-[2/3] w-[62%] self-center rounded-xl"
          style={{ background: "linear-gradient(160deg, #2c2c31 0%, #111113 70%)" }}
        />
        <div className="mt-6">
          <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em]" style={{ color: RED }}>
            {sample.nudge.label}
          </p>
          <p className="mt-1.5 text-[1.15rem] font-bold leading-snug">{sample.nudge.line}</p>
          {started ? (
            <p key="on" className="proto-in mt-5 text-[0.85rem] text-white/75" aria-live="polite">
              Playing with {sample.language} subtitles only.
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="mt-5 rounded-lg bg-white px-4 py-2.5 text-[0.88rem] font-bold text-[#141414] hover:bg-white/90"
            >
              {sample.nudge.button}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// 4. Badges and a NetFLEXERS leaderboard: a weekly podium race for the home.
function Crown() {
  return (
    <svg viewBox="0 0 24 16" className="h-4 w-6" aria-hidden="true">
      <path d="M2 14 L4 4 L9 9 L12 2 L15 9 L20 4 L22 14 Z" fill="#F5C518" stroke="#b8901a" strokeWidth="0.8" strokeLinejoin="round" />
    </svg>
  );
}

function Medal({ name, earned, progress }: { name: string; earned: boolean; progress?: { have: number; need: number } }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const pct = progress ? progress.have / progress.need : 1;
  return (
    <li className="flex w-[30%] flex-col items-center text-center">
      <span className="relative grid h-14 w-14 place-items-center">
        <svg viewBox="0 0 50 50" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="25" cy="25" r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="4" />
          <circle
            cx="25"
            cy="25"
            r={r}
            fill="none"
            stroke={earned ? RED : "rgba(255,255,255,0.75)"}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${c * pct} ${c}`}
          />
        </svg>
        <span
          className="grid h-10 w-10 place-items-center rounded-full text-[0.95rem] font-extrabold"
          style={earned ? { background: RED, color: "#fff" } : { background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)" }}
          aria-hidden="true"
        >
          {earned ? "\u2605" : `${Math.round(pct * 100)}%`}
        </span>
      </span>
      <span className={`mt-1.5 text-[0.66rem] font-bold leading-tight ${earned ? "text-white" : "text-white/60"}`}>{name}</span>
      <span className="sr-only">{earned ? "Earned." : progress ? `${progress.have} of ${progress.need} words.` : ""}</span>
      {!earned && progress && (
        <span className="text-[0.6rem] text-white/50" aria-hidden="true">
          {progress.need - progress.have} to go
        </span>
      )}
    </li>
  );
}

function PodiumColumn({ row, rank, top, run, reduce }: { row: { name: string; initial: string; words: number }; rank: number; top: number; run: boolean; reduce: boolean }) {
  const words = useCountUp(run ? row.words : 0, !reduce, 1100, 0);
  const lead = rank === 1;
  const height = run || reduce ? Math.max(28, (row.words / top) * 96) : 0;
  return (
    <li className="flex w-[30%] flex-col items-center">
      <span className="h-4">{lead && <Crown />}</span>
      <span
        className="mt-1 grid h-10 w-10 place-items-center rounded-full text-[0.9rem] font-extrabold"
        style={lead ? { background: "#fff", color: "#141414", boxShadow: `0 0 0 3px ${RED}` } : { background: "rgba(255,255,255,0.14)", color: "#fff" }}
        aria-hidden="true"
      >
        {row.initial}
      </span>
      <span className={`mt-1.5 text-[0.8rem] ${lead ? "font-bold" : "text-white/80"}`}>{row.name}</span>
      <span className="text-[0.75rem] tabular-nums text-white/70">
        <span className={lead ? "font-bold text-white" : ""}>{words}</span> words
      </span>
      <span
        className="mt-1.5 flex w-full items-start justify-center rounded-t-lg pt-1.5 text-[1.1rem] font-extrabold transition-[height] duration-[900ms] ease-out motion-reduce:transition-none"
        style={{ height, background: lead ? RED : "rgba(255,255,255,0.14)" }}
        aria-hidden="true"
      >
        {rank}
      </span>
    </li>
  );
}

function LeaderboardScreen({ sample }: { sample: LearnSample }) {
  const lb = sample.leaderboard;
  const reduce = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (inView) setRun(true);
  }, [inView]);

  const ranked = [...lb.rows].sort((x, y) => y.words - x.words);
  const top = ranked[0].words;
  const youIdx = ranked.findIndex((r) => r.name === "You");
  const callout =
    youIdx === 0
      ? `You lead ${ranked[1].name} by ${ranked[0].words - ranked[1].words} words.`
      : `${ranked[youIdx - 1].words - ranked[youIdx].words} words to pass ${ranked[youIdx - 1].name}.`;
  // Podium order: 2nd, 1st, 3rd.
  const podium = [ranked[1], ranked[0], ranked[2]].map((row) => ({ row, rank: ranked.indexOf(row) + 1 }));

  return (
    <div ref={ref} className="absolute inset-0 flex flex-col px-5 pb-6 pt-8">
      <div className="flex items-center justify-between">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em]" style={{ color: RED }}>
          NetFLEXERS
        </p>
        <Sample />
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <div className="flex items-end justify-between gap-2">
          <p className="text-[1.3rem] font-extrabold leading-tight tracking-[-0.03em]">{lb.heading}</p>
          <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[0.62rem] font-semibold text-white/75">Resets in {lb.resetsIn}</span>
        </div>

        <ol className="mt-4 flex items-end justify-between" aria-label="Leaderboard">
          {podium.map(({ row, rank }) => (
            <PodiumColumn key={row.name} row={row} rank={rank} top={top} run={run} reduce={reduce} />
          ))}
        </ol>
        <p className="sr-only">
          {ranked.map((r, i) => `${i + 1}. ${r.name}, ${r.words} words.`).join(" ")}
        </p>

        <p className="mt-3 rounded-xl px-3 py-2 text-center text-[0.8rem] font-semibold" style={{ background: "rgba(229,9,20,0.16)", color: "#ff8a8f" }}>
          {callout}
        </p>

        <p className="mt-5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white/50">Badges</p>
        <ul className="mt-2 flex justify-between">
          {lb.badges.map((b) => (
            <Medal key={b.name} {...b} />
          ))}
        </ul>
      </div>
    </div>
  );
}

const screens = [SubtitlesScreen, QuizScreen, NudgeScreen, LeaderboardScreen];
const hints = [
  "Watch the show play through. More words switch as you go, with their meanings.",
  "Answer, or skip. Three quick questions.",
  "Tap the button to start the show in the new language.",
  "Your home's race this week, and the badges you're chasing.",
];

export function LearnPrototype({ concept, sample }: { concept: Concept; sample: LearnSample }) {
  const roadmap = (concept.roadmap ?? []).slice(0, screens.length);
  const [active, setActive] = useState(0);
  const phase = roadmap[active];
  const Screen = screens[active];
  if (!phase) return null;

  return (
    <div className="flex flex-col items-center">
      <div role="tablist" aria-label="Roadmap feature" className="inline-flex rounded-full bg-white p-1 shadow-[inset_0_0_0_1px_var(--color-line)]">
        {roadmap.map((r, i) => (
          <button
            key={`${r.phase}-${i}`}
            type="button"
            role="tab"
            id={`learn-tab-${i}`}
            aria-selected={i === active}
            aria-controls="learn-panel"
            aria-label={`${r.phase}: ${r.name}`}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setActive((active + 1) % roadmap.length);
              if (e.key === "ArrowLeft") setActive((active - 1 + roadmap.length) % roadmap.length);
            }}
            tabIndex={i === active ? 0 : -1}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[0.82rem] transition-colors sm:px-4 sm:text-[0.9rem] ${
              i === active ? "bg-ink text-white" : "text-steel hover:text-ink"
            }`}
          >
            {r.phase}
          </button>
        ))}
      </div>

      <h3 className="display-md mt-6 max-w-[30ch] text-center text-[1.2rem] leading-snug">{phase.name}</h3>

      <div
        id="learn-panel"
        role="tabpanel"
        aria-labelledby={`learn-tab-${active}`}
        className="mt-6 flex flex-col items-center"
      >
        <PhoneFit>
        <div
          key={active}
          role="region"
          aria-roledescription="prototype screen"
          aria-label={phase.name}
          aria-describedby="learn-mockup"
          className={phoneFrameClass}
        >
          <Screen sample={sample} />
        </div>
        </PhoneFit>
        {phase.mockup && (
          <p id="learn-mockup" className="sr-only">
            Example screen: {phase.mockup}
          </p>
        )}
        <p className="mt-5 text-center text-[0.85rem] text-steel">{hints[active]}</p>
        <p className="mt-3 max-w-[46ch] text-center text-[0.95rem] text-ink">{phase.userValue}</p>
      </div>
    </div>
  );
}
