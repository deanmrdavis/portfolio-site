"use client";

import { useEffect, useRef, useState } from "react";
import type { Concept } from "@/content/types";
import type { UberDDSample } from "@/content/prototypes";
import { HomeIndicator, PrototypeStage, StatusBar } from "./PrototypeStage";
import { SHOW_SCREEN_EVENT } from "./ScreenLinks";

// Uber DD ("uber-dd-story"), added 2026-12-18, built to the Uber Events bar (Dec 16):
// one sample night, Jordan driving your 2019 CR-V home from Sam's, one tab per roadmap phase.
// Real ride-app anatomy (status bar, made-up street-grid map with bottom sheets, back buttons,
// sticky black pill actions) without copying Uber: no logo, wordmark or real app chrome.
// Light mode only. The green accent is used only for checks and a toggle's on state.
// Everything inside the phone is sized in rem so PhoneFit can scale it.

const GREEN = "#06C167";
const MUTED = "text-[#5e5e5e]"; // 6.4:1 on white

type Go = (step: number) => void;
type ScreenProps = { s: UberDDSample; go: Go };

// ---- Phone chrome -----------------------------------------------------------

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back"
      className="absolute left-[0.75rem] top-[2.55rem] z-30 grid h-[1.9rem] w-[1.9rem] place-items-center rounded-full bg-white shadow-[0_0.15rem_0.6rem_rgba(0,0,0,0.18)] hover:bg-[#f3f3f3]"
    >
      <svg viewBox="0 0 16 16" className="h-[0.8rem] w-[0.8rem]" aria-hidden="true">
        <path d="M10 3 5 8l5 5" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function Sheet({ children }: { children: React.ReactNode }) {
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 z-20 rounded-t-[1.15rem] bg-white px-[1rem] pb-[1.35rem] pt-[0.45rem] shadow-[0_-0.35rem_1.4rem_rgba(0,0,0,0.13)]">
      <span aria-hidden="true" className="mx-auto mb-[0.7rem] block h-[0.22rem] w-[2.1rem] rounded-full bg-[#d9d9d9]" />
      {children}
    </div>
  );
}

// Status screens (the DD on the way, the drive home) change on their own in a real app.
// Here the whole sheet is one button that moves to the next screen, with a quiet hint.
function ContinueSheet({ onNext, hint, children }: { onNext: () => void; hint: string; children: React.ReactNode }) {
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 z-20 rounded-t-[1.15rem] bg-white shadow-[0_-0.35rem_1.4rem_rgba(0,0,0,0.13)]">
      <button type="button" onClick={onNext} className="block w-full rounded-t-[1.15rem] px-[1rem] pb-[1.35rem] pt-[0.45rem] text-left hover:bg-[#fafafa]">
        <span aria-hidden="true" className="mx-auto mb-[0.7rem] block h-[0.22rem] w-[2.1rem] rounded-full bg-[#d9d9d9]" />
        {children}
        <span className={`mt-[0.7rem] flex items-center justify-center gap-[0.25rem] text-[0.62rem] font-medium ${MUTED}`}>
          {hint}
          <svg viewBox="0 0 16 16" className="h-[0.6rem] w-[0.6rem]" aria-hidden="true">
            <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </div>
  );
}

// Radio group with arrow-key movement and one tab stop, as keyboard and screen-reader users expect.
function useRadioKeys<T>(options: T[], value: T, set: (v: T) => void) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (i: number) => ({
    ref: (el: HTMLButtonElement | null) => {
      refs.current[i] = el;
    },
    tabIndex: options[i] === value ? 0 : -1,
    onKeyDown: (e: React.KeyboardEvent) => {
      const n = options.length;
      const to = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + n) % n : -1;
      if (to < 0) return;
      e.preventDefault();
      set(options[to]);
      refs.current[to]?.focus();
    },
  });
}

function Primary({ children, onClick, done = false }: { children: React.ReactNode; onClick?: () => void; done?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-disabled={done || undefined}
      className={`flex h-[2.55rem] w-full items-center justify-center gap-[0.35rem] rounded-full text-[0.8rem] font-semibold transition-colors motion-reduce:transition-none ${
        done ? "bg-[#eeeeee] text-black" : "bg-black text-white hover:bg-[#262626]"
      }`}
    >
      {done && <Tick className="h-[0.85rem] w-[0.85rem]" />}
      {children}
    </button>
  );
}

// Green check in a circle: the only place the accent appears besides a switch's on state.
function Tick({ className = "h-[0.85rem] w-[0.85rem]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`${className} shrink-0`} aria-hidden="true">
      <circle cx="8" cy="8" r="7.2" fill={GREEN} />
      <path d="M4.6 8.3 7 10.6 11.4 5.8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Switch({ on, onChange, labelledBy }: { on: boolean; onChange: (v: boolean) => void; labelledBy: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-labelledby={labelledBy}
      onClick={() => onChange(!on)}
      className="relative h-[1.35rem] w-[2.3rem] shrink-0 rounded-full transition-colors motion-reduce:transition-none"
      style={{ background: on ? GREEN : "#8a8a8a" }}
    >
      <span
        aria-hidden="true"
        className={`absolute top-[0.125rem] h-[1.1rem] w-[1.1rem] rounded-full bg-white shadow transition-[left] motion-reduce:transition-none ${
          on ? "left-[1.075rem]" : "left-[0.125rem]"
        }`}
      />
    </button>
  );
}

const TONES = ["#1f1f1f", "#4b4b4b", "#7a7a7a"];

function Avatar({ initial, i = 0, size = "1.7rem" }: { initial: string; i?: number; size?: string }) {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full text-[0.64rem] font-semibold text-white"
      style={{ width: size, height: size, background: TONES[i % TONES.length] }}
    >
      {initial}
    </span>
  );
}

function CarIcon({ className = "h-[1.05rem] w-[1.05rem]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <path
        d="M5 11 7 6.5A2 2 0 0 1 8.8 5.3h6.4A2 2 0 0 1 17 6.5l2 4.5v6a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-1v-1H8.2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"
        fill="#000"
      />
      <circle cx="8" cy="13" r="1.3" fill="#fff" />
      <circle cx="16" cy="13" r="1.3" fill="#fff" />
      <path d="M7.4 10 8.7 7h6.6l1.3 3z" fill="#fff" opacity="0.85" />
    </svg>
  );
}

function IconBubble({ children }: { children: React.ReactNode }) {
  return (
    <span aria-hidden="true" className="grid h-[1.9rem] w-[1.9rem] shrink-0 place-items-center rounded-full bg-[#f0f0f0]">
      {children}
    </span>
  );
}

// ---- Map ------------------------------------------------------------------------

type MapKind = "home-route" | "coming" | "here" | "driving" | "parked" | "sams" | "robotaxi";

// Made-up places on a made-up grid.
const SAMS = { x: 40, y: 205 };
const HOME = { x: 212, y: 62 };
const ROUTE_HOME = `M${SAMS.x} ${SAMS.y}V150H${HOME.x}V${HOME.y}`;
const ROUTE_IN = `M${HOME.x} 236V150H${SAMS.x}V${SAMS.y}`;

function Label({ x, y, text, dark = false }: { x: number; y: number; text: string; dark?: boolean }) {
  const w = text.length * 5.2 + 14;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y="-9" width={w} height="18" rx="9" fill={dark ? "#000" : "#fff"} stroke="#000" strokeWidth={dark ? 0 : 1.2} />
      <text y="3.4" textAnchor="middle" fontSize="9" fontWeight="600" fill={dark ? "#fff" : "#000"} fontFamily="inherit">
        {text}
      </text>
    </g>
  );
}

function Pin({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0c-9-9-14-14-14-21a14 14 0 0 1 28 0c0 7-5 12-14 21z" fill="#000" />
      <circle cy="-21" r="4.5" fill="#fff" />
    </g>
  );
}

function HomeMark({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="11" fill="#000" />
      <path d="M-5.5 0.5 0 -4.8 5.5 0.5V5.5H-5.5z" fill="#fff" />
    </g>
  );
}

// Top-down car. `robo` adds a roof sensor for the robotaxi.
function CarMark({ x, y, rotate = 0, robo = false }: { x: number; y: number; rotate?: number; robo?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <circle r="15" fill="#000" fillOpacity="0.08" />
      <rect x="-6.5" y="-10.5" width="13" height="21" rx="3.6" fill="#000" stroke="#fff" strokeWidth="1.6" />
      <rect x="-4.6" y="-7" width="9.2" height="4.2" rx="1.2" fill="#fff" opacity="0.9" />
      {robo && <circle cy="1.6" r="2.4" fill="#fff" />}
    </g>
  );
}

function MapView({ kind, s }: { kind: MapKind; s: UberDDSample }) {
  const sams = s.plan.place;
  return (
    <svg aria-hidden="true" viewBox="0 0 260 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <rect width="260" height="560" fill="#eceef0" />
      <rect x="134" y="168" width="64" height="66" rx="8" fill="#e0e4de" />
      <rect x="58" y="72" width="46" height="60" rx="7" fill="#e2e4e8" />
      <g stroke="#f8f9fa" strokeWidth="4">
        {[30, 95, 210, 290, 380, 470].map((y) => (
          <path key={y} d={`M0 ${y}H260`} />
        ))}
        {[80, 168, 236].map((x) => (
          <path key={x} d={`M${x} 0V560`} />
        ))}
      </g>
      <g stroke="#ffffff" strokeLinecap="round">
        <path d="M0 150H260" strokeWidth="10" />
        <path d="M0 250H260" strokeWidth="8" />
        <path d="M0 420H260" strokeWidth="10" />
        <path d="M40 0V560" strokeWidth="8" />
        <path d="M120 0V560" strokeWidth="10" />
        <path d="M212 0V560" strokeWidth="8" />
        <path d="M-10 330 270 60" strokeWidth="12" />
      </g>

      {kind === "home-route" && (
        <>
          <path d={ROUTE_HOME} fill="none" stroke="#000" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={SAMS.x} cy={SAMS.y} r="6.5" fill="#fff" stroke="#000" strokeWidth="3.5" />
          <HomeMark x={HOME.x} y={HOME.y} />
          <Label x={HOME.x - 6} y={HOME.y + 22} text={s.pick.home} dark />
        </>
      )}

      {kind === "coming" && (
        <>
          <path d={ROUTE_IN} fill="none" stroke="#000" strokeWidth="3.5" strokeDasharray="1 7" strokeLinecap="round" />
          <Pin x={SAMS.x} y={SAMS.y} />
          <Label x={SAMS.x + 26} y={SAMS.y - 34} text={sams} />
          <CarMark x={HOME.x} y={196} />
          <Label x={HOME.x - 4} y={174} text={s.onTheWay.eta} dark />
        </>
      )}

      {kind === "here" && (
        <>
          <Pin x={SAMS.x} y={SAMS.y} />
          <Label x={SAMS.x + 26} y={SAMS.y - 34} text={sams} />
          <CarMark x={SAMS.x + 24} y={SAMS.y + 8} rotate={90} />
          <g transform={`translate(${SAMS.x + 52} ${SAMS.y + 8})`}>
            <circle r="9" fill="#fff" stroke="#000" strokeWidth="3" />
            <text y="3.2" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#000" fontFamily="inherit">
              {s.onTheWay.name[0]}
            </text>
          </g>
        </>
      )}

      {kind === "driving" && (
        <>
          <path d={ROUTE_HOME} fill="none" stroke="#000" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
          <path d={`M${SAMS.x} ${SAMS.y}V150H120`} fill="none" stroke="#9a9a9a" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
          <HomeMark x={HOME.x} y={HOME.y} />
          <CarMark x={120} y={150} rotate={90} />
        </>
      )}

      {kind === "parked" && (
        <>
          <HomeMark x={HOME.x} y={HOME.y} />
          <CarMark x={HOME.x - 26} y={HOME.y + 4} rotate={0} />
        </>
      )}

      {kind === "sams" && (
        <>
          <Pin x={SAMS.x} y={SAMS.y} />
          <Label x={SAMS.x + 26} y={SAMS.y - 34} text={sams} />
        </>
      )}

      {kind === "robotaxi" && (
        <>
          <path d={ROUTE_IN} fill="none" stroke="#000" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
          <CarMark x={SAMS.x + 22} y={SAMS.y + 6} rotate={90} />
          <Pin x={SAMS.x} y={SAMS.y} />
          <CarMark x={HOME.x} y={176} robo />
          <Label x={HOME.x - 4} y={154 - 2} text={s.robotaxi.eta} dark />
        </>
      )}
    </svg>
  );
}

// A sheet row: label on the left, value on the right.
function Row({ left, right, first = false }: { left: React.ReactNode; right?: React.ReactNode; first?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-[0.6rem] py-[0.5rem] ${first ? "" : "border-t border-[#eeeeee]"}`}>
      <div className="min-w-0 flex-1">{left}</div>
      {right != null && <div className="shrink-0 text-right">{right}</div>}
    </div>
  );
}

// ---- Tonight (Phase 1) ---------------------------------------------------------

function PickMyCar({ s, go }: ScreenProps) {
  const p = s.pick;
  return (
    <>
      <MapView kind="home-route" s={s} />
      <Sheet>
        <h4 className="text-[1.02rem] font-bold tracking-[-0.02em]">{p.heading}</h4>
        {/* The prototype follows the My car path only, so the switch is shown, not operated. */}
        <p className="mt-[0.55rem] grid grid-cols-2 rounded-full bg-[#eeeeee] p-[0.18rem] text-center text-[0.74rem] font-semibold">
          <span className="py-[0.38rem] text-[#5e5e5e]">{p.modes[0]}</span>
          <span className="rounded-full bg-black py-[0.38rem] text-white">
            {p.modes[1]}
            <span className="sr-only"> (selected)</span>
          </span>
        </p>
        <div className="mt-[0.35rem]">
          <Row
            first
            left={
              <span className="flex items-center gap-[0.55rem]">
                <IconBubble>
                  <CarIcon className="h-[0.95rem] w-[0.95rem]" />
                </IconBubble>
                <span>
                  <span className="block text-[0.76rem] font-semibold leading-tight">{p.car}</span>
                  <span className={`block text-[0.62rem] ${MUTED}`}>{p.plate}</span>
                </span>
              </span>
            }
          />
          <Row
            left={
              <>
                <span className="block text-[0.76rem] font-semibold leading-tight">{p.dd}</span>
                <span className={`block text-[0.62rem] ${MUTED}`}>{p.ddDetail}</span>
              </>
            }
            right={
              <span className="flex items-center gap-[0.25rem] text-[0.7rem] font-semibold">
                <Tick className="h-[0.8rem] w-[0.8rem]" />
                {p.vetted}
              </span>
            }
          />
          <Row
            left={<span className="text-[0.74rem]">{p.homeLabel}</span>}
            right={<span className="text-[0.74rem] font-semibold">{p.home}</span>}
          />
        </div>
        <div className="mt-[0.55rem]">
          <Primary onClick={() => go(1)}>{p.cta}</Primary>
        </div>
      </Sheet>
    </>
  );
}

function OnTheWay({ s, go }: ScreenProps) {
  const o = s.onTheWay;
  return (
    <>
      <MapView kind="coming" s={s} />
      <BackButton onClick={() => go(0)} />
      <ContinueSheet onNext={() => go(2)} hint={s.continueHint}>
        <h4 className="text-[1.02rem] font-bold tracking-[-0.02em]">{o.heading}</h4>
        <div className="mt-[0.4rem]">
          <Row
            first
            left={
              <span className="flex items-center gap-[0.55rem]">
                <Avatar initial={o.name[0]} />
                <span>
                  <span className="flex items-center gap-[0.3rem] text-[0.78rem] font-semibold leading-tight">
                    {o.name}
                    <Tick className="h-[0.72rem] w-[0.72rem]" />
                    <span className="sr-only">{s.pick.vetted}</span>
                  </span>
                  <span className={`block text-[0.62rem] ${MUTED}`}>{o.detail}</span>
                </span>
              </span>
            }
            right={<span className="text-[1.15rem] font-bold tracking-[-0.03em]">{o.eta}</span>}
          />
          <Row
            left={<span className={`text-[0.72rem] ${MUTED}`}>{o.pickupLabel}</span>}
            right={<span className="text-[0.74rem] font-semibold">{o.pickup}</span>}
          />
        </div>
      </ContinueSheet>
    </>
  );
}

function DDHere({ s, go }: ScreenProps) {
  const h = s.here;
  return (
    <>
      <MapView kind="here" s={s} />
      <BackButton onClick={() => go(1)} />
      <Sheet>
        <h4 className="text-[1.02rem] font-bold tracking-[-0.02em]">{h.heading}</h4>
        <div className="mt-[0.4rem]">
          <Row
            first
            left={
              <span className="flex items-center gap-[0.55rem]">
                <Avatar initial={s.onTheWay.name[0]} />
                <span className="text-[0.76rem] font-medium">{h.role}</span>
              </span>
            }
          />
          {h.checks.map((c) => (
            <Row key={c} left={<span className="text-[0.76rem]">{c}</span>} right={<Tick />} />
          ))}
        </div>
        <div className="mt-[0.6rem]">
          <Primary onClick={() => go(3)}>{h.cta}</Primary>
        </div>
      </Sheet>
    </>
  );
}

function DrivingHome({ s, go }: ScreenProps) {
  const d = s.driving;
  return (
    <>
      <MapView kind="driving" s={s} />
      <ContinueSheet onNext={() => go(4)} hint={s.continueHint}>
        <div className="flex items-baseline justify-between">
          <h4 className="text-[1.02rem] font-bold tracking-[-0.02em]">{d.heading}</h4>
          <span className="text-[1.15rem] font-bold tracking-[-0.03em]">{d.eta}</span>
        </div>
        <div className="mt-[0.4rem]">
          <Row
            first
            left={
              <span className="flex items-center gap-[0.55rem]">
                <IconBubble>
                  <CarIcon className="h-[0.95rem] w-[0.95rem]" />
                </IconBubble>
                <span>
                  <span className="block text-[0.76rem] font-semibold leading-tight">{d.car}</span>
                  <span className={`block text-[0.62rem] ${MUTED}`}>
                    {s.here.role}: {s.onTheWay.name}
                  </span>
                </span>
              </span>
            }
          />
          <Row
            left={<span className="text-[0.76rem]">{d.shared}</span>}
            right={
              <span className="relative flex h-[0.85rem] w-[0.85rem] items-center justify-center">
                <span aria-hidden="true" className="absolute h-full w-full animate-ping rounded-full opacity-40 motion-reduce:animate-none" style={{ background: GREEN }} />
                <Tick />
              </span>
            }
          />
        </div>
      </ContinueSheet>
    </>
  );
}

function YoureHome({ s, go }: ScreenProps) {
  const h = s.home;
  return (
    <>
      <MapView kind="parked" s={s} />
      <Sheet>
        <div className="flex items-center gap-[0.6rem]">
          <Tick className="h-[1.6rem] w-[1.6rem]" />
          <h4 className="text-[1.1rem] font-bold tracking-[-0.025em]">{h.heading}</h4>
        </div>
        <p className="mt-[0.6rem] text-[0.82rem] font-semibold">{h.detail}</p>
        <p className={`mt-[0.2rem] text-[0.7rem] ${MUTED}`}>{h.leaving}</p>
        <div className="mt-[0.85rem]">
          <Primary onClick={() => go(0)}>{h.cta}</Primary>
        </div>
      </Sheet>
    </>
  );
}

// ---- Plan it sober (Phase 2) ---------------------------------------------------

function PlanItSober({ s }: ScreenProps) {
  const p = s.plan;
  const [time, setTime] = useState(p.selected);
  const [drop, setDrop] = useState(true);
  const [done, setDone] = useState(false);
  const pickTime = (t: string) => {
    setTime(t);
    setDone(false);
  };
  const radio = useRadioKeys(p.times, time, pickTime);
  return (
    <>
      <MapView kind="sams" s={s} />
      <Sheet>
        <h4 className="text-[1.02rem] font-bold tracking-[-0.02em]">{p.heading}</h4>
        <p className={`mt-[0.15rem] text-[0.68rem] ${MUTED}`}>
          {p.at} {p.place}
        </p>
        <div role="radiogroup" aria-label={p.heading} className="mt-[0.6rem] flex gap-[0.35rem]">
          {p.times.map((t, i) => (
            <button
              key={t}
              {...radio(i)}
              type="button"
              role="radio"
              aria-checked={time === t}
              onClick={() => pickTime(t)}
              className={`flex-1 rounded-full py-[0.38rem] text-[0.74rem] font-semibold transition-colors motion-reduce:transition-none ${
                time === t ? "bg-black text-white" : "bg-white text-black shadow-[inset_0_0_0_0.09rem_#d0d0d0] hover:shadow-[inset_0_0_0_0.09rem_#000]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-[0.6rem] flex items-center justify-between border-y border-[#eeeeee] py-[0.55rem]">
          <span className="flex items-center gap-[0.5rem]">
            <Avatar initial="A" i={1} size="1.45rem" />
            <span id="dd-drop-alex" className="text-[0.74rem] font-medium">
              {p.toggle}
            </span>
          </span>
          <Switch on={drop} onChange={setDrop} labelledBy="dd-drop-alex" />
        </div>
        <div className="mt-[0.75rem]" aria-live="polite">
          <Primary done={done} onClick={() => setDone(true)}>
            {done ? p.done.replace("{time}", time) : p.cta}
          </Primary>
        </div>
      </Sheet>
    </>
  );
}

// ---- Photos both ways (Phase 3) ------------------------------------------------

// Plain silhouettes of a small SUV from each side. Not a real car photo.
function CarSide({ side }: { side: string }) {
  const k = side.toLowerCase();
  return (
    <svg viewBox="0 0 80 44" className="h-[2.2rem] w-auto" aria-hidden="true">
      {k === "front" || k === "back" ? (
        <g>
          <path d="M14 24 20 11a4 4 0 0 1 3.6-2.4h32.8A4 4 0 0 1 60 11l6 13v10a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill="#c9cbce" />
          <path d="M22 22 26 13h28l4 9z" fill={k === "front" ? "#eef0f2" : "#b3b6ba"} />
          <rect x="11" y="34" width="10" height="7" rx="2" fill="#7d8085" />
          <rect x="59" y="34" width="10" height="7" rx="2" fill="#7d8085" />
          {k === "front" ? (
            <>
              <rect x="19" y="27" width="10" height="3.5" rx="1.5" fill="#fff" />
              <rect x="51" y="27" width="10" height="3.5" rx="1.5" fill="#fff" />
              <rect x="33" y="28" width="14" height="5" rx="1.5" fill="#9ea1a6" />
            </>
          ) : (
            <>
              <rect x="17" y="26" width="9" height="4" rx="1.5" fill="#8d9096" />
              <rect x="54" y="26" width="9" height="4" rx="1.5" fill="#8d9096" />
              <rect x="34" y="29" width="12" height="4" rx="1" fill="#eef0f2" />
            </>
          )}
        </g>
      ) : (
        <g transform={k === "right" ? "translate(80 0) scale(-1 1)" : undefined}>
          <path d="M6 28c0-3 1.5-5 4-6l10-3 9-9a5 5 0 0 1 3.5-1.5H54a5 5 0 0 1 3.8 1.8L64 18l7 2a4 4 0 0 1 3 4v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="#c9cbce" />
          <path d="M31 12h11v8H24zM45 12h8.5a3 3 0 0 1 2.3 1.1L61 20H45z" fill="#eef0f2" />
          <circle cx="21" cy="33" r="6.5" fill="#6f7277" />
          <circle cx="21" cy="33" r="2.6" fill="#c9cbce" />
          <circle cx="60" cy="33" r="6.5" fill="#6f7277" />
          <circle cx="60" cy="33" r="2.6" fill="#c9cbce" />
        </g>
      )}
    </svg>
  );
}

function PhotosBothWays({ s }: ScreenProps) {
  const p = s.photos;
  const [done, setDone] = useState(false);
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[1rem] pb-[1.35rem]">
      <h4 className="mt-[0.6rem] text-[1.15rem] font-bold tracking-[-0.025em]">{p.heading}</h4>
      <p className={`mt-[0.1rem] text-[0.7rem] ${MUTED}`}>{p.pickup}</p>
      <ul className="mt-[0.75rem] grid grid-cols-2 gap-[0.45rem]">
        {p.sides.map((side) => (
          <li key={side} className="relative flex h-[5.1rem] flex-col justify-between rounded-[0.75rem] bg-gradient-to-b from-[#f4f5f6] to-[#e4e6e9] px-[0.55rem] py-[0.45rem]">
            <span className="text-[0.66rem] font-semibold">{side}</span>
            <span className="flex items-end justify-between">
              <CarSide side={side} />
              <Tick className="h-[0.8rem] w-[0.8rem]" />
            </span>
            <span className="sr-only">checked</span>
          </li>
        ))}
      </ul>
      <div className="mt-[0.7rem] flex items-center justify-between border-y border-[#eeeeee] py-[0.6rem]">
        <span className="text-[0.76rem] font-medium">{p.dropoff}</span>
        <Tick />
      </div>
      <div className="mt-auto">
        <Primary done={done} onClick={() => setDone(true)}>
          {done ? p.done : p.cta}
        </Primary>
      </div>
    </div>
  );
}

// ---- Robotaxi to the job (Phase 4) ---------------------------------------------

function RobotaxiToTheJob({ s }: ScreenProps) {
  const r = s.robotaxi;
  const [done, setDone] = useState(false);
  return (
    <>
      <MapView kind="robotaxi" s={s} />
      <Sheet>
        <div className="flex items-center gap-[0.55rem]">
          <Avatar initial={s.onTheWay.name[0]} />
          <h4 className="text-[1.02rem] font-bold tracking-[-0.02em]">{r.heading}</h4>
        </div>
        <div className="mt-[0.45rem]">
          <Row
            first
            left={<span className="text-[0.74rem]">{r.byLabel}</span>}
            right={<span className="text-[0.76rem] font-semibold">{r.eta}</span>}
          />
          <Row
            left={<span className="text-[0.74rem]">{r.carLabel}</span>}
            right={<span className="text-[0.76rem] font-semibold">{r.car}</span>}
          />
        </div>
        <div className="mt-[0.6rem]">
          <Primary done={done} onClick={() => setDone(true)}>
            {done ? r.done : r.cta}
          </Primary>
        </div>
      </Sheet>
    </>
  );
}

const flows = [[PickMyCar, OnTheWay, DDHere, DrivingHome, YoureHome], [PlanItSober], [PhotosBothWays], [RobotaxiToTheJob]];

export function UberDDPrototype({ concept, sample }: { concept: Concept; sample: UberDDSample }) {
  const roadmap = (concept.roadmap ?? []).slice(0, flows.length);
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);

  // Roadmap card "Example screens" links open a given tab and screen here. Card screens map
  // onto prototype steps (Tonight has more screens than its card lists).
  useEffect(() => {
    const show = (e: Event) => {
      const { tab: t, step: n } = (e as CustomEvent<{ tab: number; step: number }>).detail;
      if (!flows[t]) return;
      setTab(t);
      setStep(sample.screenSteps[t]?.[n] ?? 0);
    };
    window.addEventListener(SHOW_SCREEN_EVENT, show);
    return () => window.removeEventListener(SHOW_SCREEN_EVENT, show);
  }, [sample]);

  if (roadmap.length < flows.length) return null;

  // Steps per tab: Tonight from the sample (two of its captions come from the card), the rest
  // straight from each card's screens.
  const stepsFor = (i: number) => {
    const cardScreens = roadmap[i].screens ?? [];
    const base =
      i === 0
        ? sample.tonightSteps.map((t) => {
            const sc = t.fromConcept != null ? cardScreens[t.fromConcept] : undefined;
            return { caption: sc?.caption ?? t.caption, mockup: sc?.mockup };
          })
        : cardScreens.map((sc) => ({ caption: sc.caption, mockup: sc.mockup as string | undefined }));
    return base.map((b, j) => ({ ...b, note: sample.notes[i]?.[j] }));
  };
  const tabs = roadmap.map((r, i) => ({
    label: sample.tabs[i],
    kicker: r.phase,
    name: r.name,
    value: sample.scenes[i],
    steps: stepsFor(i).map(({ caption, note }) => ({ caption, note })),
  }));
  const current = stepsFor(tab)[step];

  const go = (n: number) => {
    setStep(n);
    // Keep keyboard users inside the phone after an in-screen button changes the screen.
    requestAnimationFrame(() => screenRef.current?.focus());
  };
  const Screen = flows[tab][step] ?? flows[tab][0];

  return (
    <>
    <p className="mx-auto -mt-3 mb-6 max-w-[52ch] text-center text-[0.95rem] font-medium text-ink">{sample.intro}</p>
    <PrototypeStage
      id="dd"
      tabs={tabs}
      tab={tab}
      step={step}
      onTab={(i) => {
        setTab(i);
        setStep(0);
      }}
      onStep={setStep}
      tablistLabel="Roadmap phases"
      screenLabel={current?.caption ?? roadmap[tab].name}
      description={
        current
          ? `Example screen ${step + 1} of ${flows[tab].length}: ${current.mockup ?? `${current.caption}. ${current.note ?? ""}`}`
          : undefined
      }
      screenRef={screenRef}
      compactTabs
    >
      <StatusBar label={sample.sampleLabel} />
      <Screen s={sample} go={go} />
      <HomeIndicator />
    </PrototypeStage>
    </>
  );
}
