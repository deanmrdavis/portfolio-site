"use client";

import { useEffect, useRef, useState } from "react";
import type { Concept } from "@/content/types";
import type { UberEventsSample } from "@/content/prototypes";
import { PhoneFit, phoneFrameClass } from "./Phone";
import { SHOW_SCREEN_EVENT } from "./ScreenLinks";

// Uber Events ("uber-events-story"): one sample event followed from all three sides.
// Three tabs, one per launch card, each stepping through that card's three screens.
// An Uber-like feel without copying Uber: white screens, black type, rounded cards, black
// pill buttons, simple route lines on a grey map block. No logo, wordmark or real app
// chrome. One green accent, used only for the toggle's on state and the verified check.

const GREEN = "#06C167";
const MUTED = "text-[#5e5e5e]"; // 6.4:1 on white

type ScreenProps = { s: UberEventsSample; go: (step: number) => void };

function Chip({ s }: { s: UberEventsSample }) {
  return (
    <span className="shrink-0 rounded-full px-2 py-0.5 text-[0.56rem] font-semibold uppercase tracking-[0.1em] text-[#5e5e5e] shadow-[inset_0_0_0_1px_#c8c8c8]">
      {s.sampleChip}
    </span>
  );
}

function Top({ s, title, onBack }: { s: UberEventsSample; title: string; onBack?: () => void }) {
  return (
    <div>
      {onBack && (
        <button type="button" onClick={onBack} className={`-ml-1 mb-1 rounded-md px-1 text-[0.72rem] font-medium ${MUTED} hover:text-black`}>
          <span aria-hidden="true">‹ </span>
          {s.back}
        </button>
      )}
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-[1.2rem] font-bold leading-[1.15] tracking-[-0.03em]">{title}</h4>
        <Chip s={s} />
      </div>
    </div>
  );
}

function PillButton({ children, onClick, done }: { children: React.ReactNode; onClick?: () => void; done?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`mt-auto w-full rounded-full py-2.5 text-[0.88rem] font-semibold transition-colors motion-reduce:transition-none ${
        done ? "bg-[#eeeeee] text-black" : "bg-black text-white hover:bg-[#333]"
      }`}
    >
      {children}
    </button>
  );
}

// Grey map block with a plain route line: start dot, end square, optional pickup dots.
function MapBlock({ pickups = false }: { pickups?: boolean }) {
  return (
    <svg viewBox="0 0 220 120" className="w-full rounded-2xl bg-[#eeeeee]" aria-hidden="true">
      <g stroke="#dcdcdc" strokeWidth="6" fill="none">
        <path d="M0 40 H220" />
        <path d="M0 92 H220" />
        <path d="M70 0 V120" />
        <path d="M160 0 V120" />
      </g>
      {pickups ? (
        <>
          <path d="M28 92 L70 72 L110 84 L160 40 L192 26" stroke="#000" strokeWidth="3.5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {[
            [28, 92],
            [70, 72],
            [110, 84],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="5.5" fill="#fff" stroke="#000" strokeWidth="3" />
          ))}
        </>
      ) : (
        <>
          <path d="M30 94 C70 94 70 50 110 50 S160 40 190 26" stroke="#000" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="30" cy="94" r="6" fill="#000" />
        </>
      )}
      <rect x="185" y="19" width="14" height="14" fill="#000" />
    </svg>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-[#e6e6e6] py-2.5 text-[0.82rem]">
      <span className={MUTED}>{label}</span>
      <span className="text-right font-semibold">{value}</span>
    </div>
  );
}

// ---- Rider: find it ---------------------------------------------------------

function FindList({ s, go }: ScreenProps) {
  return (
    <>
      <Top s={s} title={s.find.heading} />
      <ul className="mt-4 space-y-2">
        {s.find.events.map((e) => {
          const body = (
            <>
              <span className="block text-[0.86rem] font-semibold leading-snug">{e.title}</span>
              <span className={`mt-0.5 block text-[0.74rem] ${MUTED}`}>
                {e.when} · {e.where}
              </span>
            </>
          );
          return (
            <li key={e.title}>
              {e.tappable ? (
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="flex w-full items-center justify-between gap-2 rounded-2xl bg-[#f0f0f0] px-3.5 py-3 text-left shadow-[inset_0_0_0_1.5px_#000] hover:bg-[#e8e8e8]"
                >
                  <span>{body}</span>
                  <span aria-hidden="true" className="text-[1.1rem] leading-none">›</span>
                </button>
              ) : (
                <div className="rounded-2xl px-3.5 py-3 shadow-[inset_0_0_0_1px_#e3e3e3]">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function FindEvent({ s, go }: ScreenProps) {
  const e = s.find.event;
  return (
    <>
      <Top s={s} title={e.title} />
      <p className={`mt-2 text-[0.8rem] ${MUTED}`}>{e.meta}</p>
      <div className="mt-4 rounded-2xl bg-[#f3f3f3] p-3.5">
        <p className="text-[0.84rem] font-semibold">{e.host}</p>
        <p className={`mt-2 text-[0.8rem] ${MUTED}`}>{e.ride}</p>
      </div>
      <PillButton onClick={() => go(2)}>{e.cta}</PillButton>
    </>
  );
}

function FindGoing({ s }: ScreenProps) {
  const g = s.find.going;
  return (
    <>
      <Top s={s} title={g.heading} />
      <div className="mt-4">
        <MapBlock />
      </div>
      <div className="mt-3">
        <Row label={g.pickupLabel} value={g.pickup} />
        <Row label={g.homeLabel} value={g.home} />
      </div>
    </>
  );
}

// ---- Host: post it ----------------------------------------------------------

function HostPost({ s, go }: ScreenProps) {
  const p = s.host.post;
  const [cat, setCat] = useState(p.selected);
  return (
    <>
      <Top s={s} title={p.heading} />
      <div className="mt-4 space-y-2">
        <p className="rounded-xl bg-[#f3f3f3] px-3 py-2.5 text-[0.84rem] font-medium">{p.title}</p>
        <p className="rounded-xl bg-[#f3f3f3] px-3 py-2.5 text-[0.84rem] font-medium">{p.when}</p>
      </div>
      <div className="mt-3 flex gap-1.5" role="group" aria-label="Category">
        {p.categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full px-3 py-1 text-[0.76rem] font-semibold ${
              cat === c ? "bg-black text-white" : "text-black shadow-[inset_0_0_0_1.5px_#000]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <PillButton onClick={() => go(1)}>{p.cta}</PillButton>
    </>
  );
}

function HostReach({ s }: ScreenProps) {
  const r = s.host.reach;
  return (
    <>
      <Top s={s} title={r.heading} />
      <div className="mt-4">
        {r.rows.map((row) => (
          <Row key={row.label} label={row.label} value={row.value} />
        ))}
      </div>
      <p className={`mt-3 text-[0.8rem] leading-snug ${MUTED}`}>{r.note}</p>
    </>
  );
}

function HostEvent({ s }: ScreenProps) {
  const e = s.host.event;
  return (
    <>
      <Top s={s} title={e.heading} />
      <p className="mt-5 text-[2.6rem] font-bold leading-none tracking-[-0.04em]">{e.going}</p>
      <p className={`mt-1 text-[0.8rem] ${MUTED}`}>{e.goingLabel}</p>
      <p className="mt-5 text-[2.6rem] font-bold leading-none tracking-[-0.04em]">{e.riding}</p>
      <p className={`mt-1 text-[0.8rem] ${MUTED}`}>{e.ridingLabel}</p>
      <p className={`mt-auto border-t border-[#e6e6e6] pt-3 text-[0.78rem] ${MUTED}`}>{e.plan}</p>
    </>
  );
}

// ---- Rider: get there together ------------------------------------------------

function TogetherChoose({ s, go }: ScreenProps) {
  const c = s.together.choose;
  return (
    <>
      <Top s={s} title={c.heading} />
      <div className="mt-4 space-y-2.5">
        {c.options.map((o) => (
          <button
            key={o.key}
            type="button"
            onClick={() => go(o.key === "crew" ? 1 : 2)}
            className="block w-full rounded-2xl px-3.5 py-3.5 text-left shadow-[inset_0_0_0_1.5px_#000] hover:bg-[#f3f3f3]"
          >
            <span className="block text-[0.9rem] font-semibold">{o.title}</span>
            <span className={`mt-0.5 block text-[0.76rem] ${MUTED}`}>{o.detail}</span>
          </button>
        ))}
      </div>
    </>
  );
}

function TogetherCrew({ s, go }: ScreenProps) {
  const c = s.together.crew;
  const [done, setDone] = useState(false);
  return (
    <>
      <Top s={s} title={c.names} onBack={() => go(0)} />
      <div className="mt-4">
        <MapBlock pickups />
      </div>
      <p className={`mt-3 text-[0.82rem] ${MUTED}`}>{c.detail}</p>
      <PillButton onClick={() => setDone(true)} done={done}>
        {done ? c.done : c.cta}
      </PillButton>
    </>
  );
}

function TogetherSolo({ s, go }: ScreenProps) {
  const c = s.together.solo;
  const [on, setOn] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <>
      <Top s={s} title={c.heading} onBack={() => go(0)} />
      <div className="mt-4 flex items-center gap-2">
        <div className="flex -space-x-1.5" aria-hidden="true">
          {c.people.map((p) => (
            <span key={p.name} className="grid h-8 w-8 place-items-center rounded-full bg-black text-[0.78rem] font-bold text-white ring-2 ring-white">
              {p.initial}
            </span>
          ))}
        </div>
        <p className="text-[0.86rem] font-semibold">{c.people.map((p) => p.name).join(", ")}</p>
      </div>
      <p className={`mt-3 text-[0.8rem] ${MUTED}`}>{c.shared}</p>
      <p className="mt-2 flex items-center gap-1.5 text-[0.8rem] font-medium">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M2.5 8.5 6.5 12 13.5 4" fill="none" stroke={GREEN} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {c.verified}
      </p>
      <div className="mt-3 flex items-center justify-between border-y border-[#e6e6e6] py-2.5">
        <span id="ride-with-women" className="text-[0.82rem]">
          {c.toggle}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-labelledby="ride-with-women"
          onClick={() => setOn((v) => !v)}
          className="relative h-6 w-10 shrink-0 rounded-full transition-colors motion-reduce:transition-none"
          style={{ background: on ? GREEN : "#8a8a8a" }}
        >
          <span
            aria-hidden="true"
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-[left] motion-reduce:transition-none ${on ? "left-[18px]" : "left-0.5"}`}
          />
        </button>
      </div>
      <PillButton onClick={() => setDone(true)} done={done}>
        {done ? c.done : c.cta}
      </PillButton>
    </>
  );
}

const flows = [
  [FindList, FindEvent, FindGoing],
  [HostPost, HostReach, HostEvent],
  [TogetherChoose, TogetherCrew, TogetherSolo],
];

export function UberEventsPrototype({ concept, sample }: { concept: Concept; sample: UberEventsSample }) {
  const roadmap = (concept.roadmap ?? []).slice(0, 3);
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const screenRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(true);
  const phase = roadmap[tab];

  // Short fade between screens (none with reduced motion, via motion-reduce classes).
  useEffect(() => {
    setShown(false);
    const r = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(r);
  }, [tab, step]);

  // Roadmap card "Example screens" links open a given tab and screen here.
  useEffect(() => {
    const show = (e: Event) => {
      const { tab: t, step: n } = (e as CustomEvent<{ tab: number; step: number }>).detail;
      setTab(t);
      setStep(n);
    };
    window.addEventListener(SHOW_SCREEN_EVENT, show);
    return () => window.removeEventListener(SHOW_SCREEN_EVENT, show);
  }, []);

  if (roadmap.length < 3 || !phase) return null;

  const pickTab = (i: number, focus = false) => {
    setTab(i);
    setStep(0);
    if (focus) tabRefs.current[i]?.focus();
  };
  const go = (n: number) => {
    setStep(n);
    // Keep keyboard users inside the phone after an in-screen button changes the screen.
    requestAnimationFrame(() => screenRef.current?.focus());
  };
  const Screen = flows[tab][step];
  const screens = phase.screens ?? [];

  return (
    <div className="flex flex-col items-center">
      <div role="tablist" aria-label="Follow the sample event" className="flex max-w-full flex-wrap justify-center gap-1 rounded-[22px] bg-white p-1 shadow-[inset_0_0_0_1px_var(--color-line)] sm:rounded-full">
        {sample.tabs.map((label, i) => (
          <button
            key={label}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`ue-tab-${i}`}
            aria-selected={i === tab}
            aria-controls="ue-panel"
            tabIndex={i === tab ? 0 : -1}
            onClick={() => pickTab(i)}
            onKeyDown={(e) => {
              const n = sample.tabs.length;
              if (e.key === "ArrowRight") { e.preventDefault(); pickTab((i + 1) % n, true); }
              if (e.key === "ArrowLeft") { e.preventDefault(); pickTab((i - 1 + n) % n, true); }
              if (e.key === "Home") { e.preventDefault(); pickTab(0, true); }
              if (e.key === "End") { e.preventDefault(); pickTab(n - 1, true); }
            }}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[0.82rem] transition-colors sm:px-4 sm:text-[0.9rem] ${
              i === tab ? "bg-ink text-white" : "text-steel hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div id="ue-panel" role="tabpanel" aria-labelledby={`ue-tab-${tab}`} className="mt-6 flex flex-col items-center">
        <p className="text-center text-[0.85rem] text-steel">
          {phase.phase}: <span className="font-medium text-ink">{phase.name}</span>
        </p>

        <PhoneFit className="mt-4">
        <div className={phoneFrameClass}>
          <div
            ref={screenRef}
            tabIndex={-1}
            role="region"
            aria-roledescription="prototype screen"
            aria-label={screens[step]?.caption ?? phase.name}
            aria-describedby="ue-mockup"
            className={`absolute inset-0 flex flex-col bg-white px-4 pb-5 pt-8 text-black transition-opacity duration-200 motion-reduce:transition-none focus:outline-none ${
              shown ? "opacity-100" : "opacity-0"
            }`}
          >
            <Screen s={sample} go={go} />
          </div>
        </div>
        </PhoneFit>
        {screens[step] && (
          <p id="ue-mockup" className="sr-only" aria-live="polite">
            Example screen {step + 1} of {screens.length}: {screens[step].mockup}
          </p>
        )}

        {screens.length > 0 && (
          <ol aria-label="Screens" className="mt-5 flex flex-wrap justify-center gap-1.5">
            {screens.map((sc, j) => (
              <li key={sc.caption}>
                <button
                  type="button"
                  aria-current={j === step ? "step" : undefined}
                  onClick={() => setStep(j)}
                  className={`rounded-full px-3 py-1.5 text-[0.8rem] transition-colors ${
                    j === step ? "bg-ink text-white" : "bg-white text-steel shadow-[inset_0_0_0_1px_var(--color-line)] hover:text-ink"
                  }`}
                >
                  <span className={j === step ? "text-white/60" : "text-steel/80"}>{j + 1}</span> {sc.caption}
                </button>
              </li>
            ))}
          </ol>
        )}
        <p className="mt-4 text-center text-[0.85rem] text-steel">{sample.hints[tab]}</p>
        <p className="mt-3 max-w-[46ch] text-center text-[0.95rem] text-ink">{phase.userValue}</p>
      </div>
    </div>
  );
}
