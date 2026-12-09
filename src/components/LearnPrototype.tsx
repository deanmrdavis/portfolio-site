"use client";

import { useState } from "react";
import type { Concept } from "@/content/types";
import type { LearnSample } from "@/content/prototypes";
import { phoneFrameClass } from "./Phone";

// Netflix & Learn ("learn-story"): one phone screen per roadmap feature, in roadmap
// order, so each screen lines up with a roadmap card. Dark, cinematic frames in black
// and white with one red accent. All names, numbers, lines and quiz content are sample.

const RED = "#E50914";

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

function Switch({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className="relative h-6 w-10 shrink-0 overflow-hidden rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      style={{ background: on ? RED : "rgba(255,255,255,0.25)" }}
    >
      <span
        className={`absolute left-0 top-0.5 h-5 w-5 rounded-full bg-white transition-transform motion-reduce:transition-none ${on ? "translate-x-[18px]" : "translate-x-0.5"}`}
      />
    </button>
  );
}

// 1. Subtitles that switch as you learn.
function SubtitlesScreen({ sample }: { sample: LearnSample }) {
  const [step, setStep] = useState(1);
  const [learning, setLearning] = useState(true);
  const line = sample.subtitles[step];
  return (
    <div className="absolute inset-0 flex flex-col px-5 pb-6 pt-8">
      <div className="flex items-center justify-between">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em]" style={{ color: RED }}>
          Now playing
        </p>
        <Sample />
      </div>

      <div className="flex flex-1 flex-col justify-center">
      {/* Player */}
      <div
        className="relative aspect-video w-full overflow-hidden rounded-xl"
        style={{ background: "radial-gradient(120% 90% at 30% 20%, #3a3a40 0%, #141416 55%, #050505 100%)" }}
      >
        <span className="absolute left-3 top-2.5 text-[0.62rem] font-semibold text-white/70">Episode {line.episode}</span>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
        <p
          key={`${step}-${learning}`}
          aria-live="polite"
          className="proto-in absolute inset-x-2 bottom-3 text-center text-[0.92rem] font-semibold leading-snug text-white"
        >
          {learning ? <Line text={line.learning} highlight /> : line.original}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-3.5 py-3">
        <p className="text-[0.85rem] font-semibold">Learning {sample.language}</p>
        <Switch on={learning} onChange={() => setLearning((v) => !v)} label={`Learning ${sample.language}`} />
      </div>

      <div className="mt-3 rounded-2xl bg-white/10 px-3.5 py-3">
        <p id="words-known" className="text-[0.85rem] font-semibold">Words you know</p>
        <div role="group" aria-labelledby="words-known" className="mt-2.5 grid grid-cols-3 gap-1.5">
          {sample.subtitles.map((s, i) => (
            <button
              key={s.wordsKnown}
              type="button"
              aria-pressed={i === step}
              onClick={() => setStep(i)}
              className={`rounded-xl py-2 text-[0.95rem] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                i === step ? "bg-white text-[#141414]" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {s.wordsKnown}
            </button>
          ))}
        </div>
        <p className="mt-2.5 text-[0.72rem] leading-snug text-white/60">
          {learning ? "Words you know switch into " + sample.language + ", underlined in red." : "Turn on learning to switch words you know."}
        </p>
      </div>
      </div>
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

// 4. Badges and a NetFLEXERS leaderboard.
function LeaderboardScreen({ sample }: { sample: LearnSample }) {
  const lb = sample.leaderboard;
  const top = Math.max(...lb.rows.map((r) => r.words));
  return (
    <div className="absolute inset-0 flex flex-col px-5 pb-6 pt-8">
      <div className="flex items-center justify-between">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em]" style={{ color: RED }}>
          NetFLEXERS
        </p>
        <Sample />
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-[1.45rem] font-extrabold leading-tight tracking-[-0.03em]">{lb.heading}</p>
        <ol className="mt-5 space-y-3">
          {lb.rows.map((r, k) => (
            <li key={r.name} className="proto-in" style={{ animationDelay: `${k * 90}ms` }}>
              <div className="flex items-baseline justify-between text-[0.92rem]">
                <span className={k === 0 ? "font-bold" : "text-white/80"}>
                  {k + 1}. {r.name}
                </span>
                <span className={k === 0 ? "font-bold" : "text-white/80"}>{r.words} words</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div className="h-full rounded-full" style={{ width: `${(r.words / top) * 100}%`, background: k === 0 ? RED : "rgba(255,255,255,0.55)" }} />
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-7 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-white/60">Badges</p>
        <ul className="mt-2.5 flex flex-wrap gap-2">
          {lb.badges.map((b, k) => (
            <li
              key={b}
              className="rounded-full border px-3 py-1.5 text-[0.8rem] font-bold"
              style={k === 0 ? { borderColor: RED, color: "#fff" } : { borderColor: "rgba(255,255,255,0.35)", color: "rgba(255,255,255,0.85)" }}
            >
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const screens = [SubtitlesScreen, QuizScreen, NudgeScreen, LeaderboardScreen];
const hints = [
  "Turn learning on and off, and change how many words you know.",
  "Answer, or skip. Three quick questions.",
  "Tap the button to start the show in the new language.",
  "Your home's week, and the badges you've earned.",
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
            aria-label={`${i + 1}. ${r.phase}: ${r.name}`}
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
            <span className={i === active ? "text-white/60" : "text-steel/70"}>{i + 1}</span> {r.phase}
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
