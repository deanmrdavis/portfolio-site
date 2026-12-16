"use client";

import { useEffect, useRef, useState } from "react";
import type { Concept } from "@/content/types";
import type { UberArt, UberEventsSample } from "@/content/prototypes";
import { PhoneFit, phoneFrameClass } from "./Phone";
import { SHOW_SCREEN_EVENT } from "./ScreenLinks";

// Uber Events ("uber-events-story"), redesigned 2026-12-16.
// One sample event followed from all three sides, three screens per launch card. The screens
// use the anatomy of a real ride app (status bar, map with a bottom sheet, sticky actions)
// without copying Uber: no logo, wordmark or real app chrome. White screens, black type,
// black pill buttons, grey map. One green accent, only for the toggle's on state and the
// verified check. Everything inside the phone is sized in rem so PhoneFit can scale it.
// Beside the phone, a step list says what each screen shows and lets you jump to it.

const GREEN = "#06C167";
const MUTED = "text-[#5e5e5e]"; // 6.4:1 on white

type Go = (step: number) => void;
type ScreenProps = { s: UberEventsSample; go: Go };

// ---- Phone chrome -----------------------------------------------------------

function StatusBar({ label, light = false }: { label: string; light?: boolean }) {
  const ink = light ? "#fff" : "#000";
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[2.3rem] items-center justify-between px-[1.05rem] pt-[0.15rem]">
      <span
        className={`rounded-full px-[0.4rem] py-[0.08rem] text-[0.48rem] font-semibold uppercase tracking-[0.12em] ${
          light ? "bg-black/30 text-white" : "bg-white/90 text-[#5e5e5e] shadow-[0_0_0_0.06rem_#e3e3e3]"
        }`}
      >
        {label}
      </span>
      <span aria-hidden="true" className="absolute left-1/2 top-[0.42rem] h-[1.1rem] w-[4.3rem] -translate-x-1/2 rounded-full bg-black" />
      <svg aria-hidden="true" viewBox="0 0 44 12" className="h-[0.55rem] w-auto">
        <g fill={ink}>
          <rect x="0" y="8" width="2.4" height="4" rx="0.6" />
          <rect x="3.6" y="6" width="2.4" height="6" rx="0.6" />
          <rect x="7.2" y="3.5" width="2.4" height="8.5" rx="0.6" />
          <rect x="10.8" y="1" width="2.4" height="11" rx="0.6" />
        </g>
        <path d="M17 5.2a8 8 0 0 1 10 0M19 7.6a4.6 4.6 0 0 1 6 0" stroke={ink} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <circle cx="22" cy="10.2" r="1.3" fill={ink} />
        <rect x="31" y="1.5" width="11" height="9" rx="2.2" stroke={ink} strokeOpacity="0.45" fill="none" />
        <rect x="32.4" y="2.9" width="7.6" height="6.2" rx="1.2" fill={ink} />
        <rect x="42.6" y="4.4" width="1.2" height="3.2" rx="0.6" fill={ink} fillOpacity="0.45" />
      </svg>
    </div>
  );
}

function HomeIndicator() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[0.32rem] left-1/2 z-40 h-[0.2rem] w-[5.4rem] -translate-x-1/2 rounded-full bg-black"
    />
  );
}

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

function Primary({ children, onClick, done = false }: { children: React.ReactNode; onClick?: () => void; done?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-[2.55rem] w-full items-center justify-center gap-[0.35rem] rounded-full text-[0.8rem] font-semibold transition-colors motion-reduce:transition-none ${
        done ? "bg-[#eeeeee] text-black" : "bg-black text-white hover:bg-[#262626]"
      }`}
    >
      {done && (
        <svg viewBox="0 0 16 16" className="h-[0.8rem] w-[0.8rem]" aria-hidden="true">
          <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {children}
    </button>
  );
}

// ---- Art, avatars, map ----------------------------------------------------------

// Abstract stand-in artwork for an event. Deliberately not a poster or a photo.
function Art({ kind, className = "" }: { kind: UberArt; className?: string }) {
  const bg = {
    movie: "linear-gradient(160deg,#1b2240 0%,#3d2a66 60%,#6b3f8f 100%)",
    bar: "linear-gradient(150deg,#f4c27a 0%,#d98a3d 55%,#9c5426 100%)",
    jam: "linear-gradient(140deg,#ffb36b 0%,#f2766b 50%,#c9457d 100%)",
  }[kind];
  return (
    <div aria-hidden="true" className={`relative overflow-hidden ${className}`} style={{ background: bg }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        {kind === "movie" && (
          <g fill="#fff">
            <path d="M50 -10 30 110h8L52 -10z" opacity="0.08" />
            <path d="M60 -10 70 110h10L64 -10z" opacity="0.06" />
            <circle cx="72" cy="28" r="10" opacity="0.18" />
          </g>
        )}
        {kind === "bar" && (
          <g fill="#fff">
            <circle cx="24" cy="70" r="8" opacity="0.22" />
            <circle cx="44" cy="40" r="5" opacity="0.2" />
            <circle cx="70" cy="62" r="12" opacity="0.16" />
            <circle cx="80" cy="24" r="4" opacity="0.25" />
          </g>
        )}
        {kind === "jam" && (
          <g fill="none" stroke="#fff">
            <circle cx="18" cy="88" r="18" strokeWidth="2.5" opacity="0.35" />
            <circle cx="18" cy="88" r="34" strokeWidth="2.5" opacity="0.25" />
            <circle cx="18" cy="88" r="50" strokeWidth="2.5" opacity="0.16" />
            <circle cx="18" cy="88" r="66" strokeWidth="2.5" opacity="0.1" />
          </g>
        )}
      </svg>
    </div>
  );
}

const TONES = ["#1f1f1f", "#4b4b4b", "#7a7a7a", "#2f2f2f"];

function Avatar({ initial, i = 0, size = "1.6rem" }: { initial: string; i?: number; size?: string }) {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full text-[0.62rem] font-semibold text-white ring-[0.12rem] ring-white"
      style={{ width: size, height: size, background: TONES[i % TONES.length] }}
    >
      {initial}
    </span>
  );
}

type MapKind = "pins" | "route" | "radius" | "crew" | "solo" | "venue";

function You({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="12" fill="#000" fillOpacity="0.08" />
      <circle r="5.5" fill="#000" stroke="#fff" strokeWidth="2.5" />
    </g>
  );
}

// A plain, made-up street grid. No real city, no real map tiles.
function MapView({ kind }: { kind: MapKind }) {
  const venue = { x: 168, y: 196 };
  return (
    <svg aria-hidden="true" viewBox="0 0 260 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <rect width="260" height="560" fill="#eceef0" />
      <rect x="134" y="156" width="74" height="84" rx="8" fill="#e0e4de" />
      <g stroke="#f8f9fa" strokeWidth="4">
        {[30, 95, 210, 290, 380, 470].map((y) => (
          <path key={y} d={`M0 ${y}H260`} />
        ))}
        {[80, 230].map((x) => (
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

      {kind === "pins" && (
        <>
          {[
            { x: 62, y: 108, big: false },
            { x: 196, y: 78, big: false },
            { x: venue.x, y: venue.y, big: true },
          ].map((p) => (
            <g key={p.x} transform={`translate(${p.x} ${p.y})`}>
              <path
                d={p.big ? "M0 0c-9-9-14-14-14-21a14 14 0 0 1 28 0c0 7-5 12-14 21z" : "M0 0c-6-6-10-10-10-15a10 10 0 0 1 20 0c0 5-4 9-10 15z"}
                fill="#000"
              />
              <circle cy={p.big ? -21 : -15} r={p.big ? 4.5 : 3.2} fill="#fff" />
            </g>
          ))}
          <You x={86} y={256} />
        </>
      )}

      {kind === "route" && (
        <>
          <path d="M70 272H120V196H162" fill="none" stroke="#000" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="70" cy="272" r="6.5" fill="#fff" stroke="#000" strokeWidth="3.5" />
          <rect x={venue.x - 6} y={venue.y - 6} width="12" height="12" fill="#000" />
          <g transform="translate(70 248)">
            <rect x="-22" y="-10" width="44" height="18" rx="9" fill="#000" />
            <text y="3" textAnchor="middle" fontSize="9" fontWeight="600" fill="#fff" fontFamily="inherit">
              3:45pm
            </text>
          </g>
        </>
      )}

      {kind === "radius" && (
        <>
          <circle cx={venue.x - 30} cy={venue.y} r="112" fill="#000" fillOpacity="0.06" stroke="#000" strokeWidth="1.5" strokeDasharray="5 5" />
          <rect x={venue.x - 37} y={venue.y - 7} width="14" height="14" fill="#000" />
          <g transform={`translate(${venue.x - 30} ${venue.y - 112})`}>
            <rect x="-17" y="-9" width="34" height="18" rx="9" fill="#fff" stroke="#000" strokeWidth="1.2" />
            <text y="4" textAnchor="middle" fontSize="9" fontWeight="600" fill="#000" fontFamily="inherit">
              2 mi
            </text>
          </g>
        </>
      )}

      {(kind === "crew" || kind === "solo") && (
        <>
          <path d="M40 290V250H120V196H162" fill="none" stroke="#000" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
          {(kind === "crew"
            ? [
                { x: 40, y: 290, l: "Y" },
                { x: 80, y: 250, l: "A" },
                { x: 120, y: 226, l: "S" },
              ]
            : [
                { x: 40, y: 290, l: "Y" },
                { x: 80, y: 250, l: "M" },
                { x: 120, y: 226, l: "J" },
              ]
          ).map((p) => (
            <g key={p.l} transform={`translate(${p.x} ${p.y})`}>
              <circle r="9" fill="#fff" stroke="#000" strokeWidth="3" />
              <text y="3.2" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#000" fontFamily="inherit">
                {p.l}
              </text>
            </g>
          ))}
          <rect x={venue.x - 6} y={venue.y - 6} width="12" height="12" fill="#000" />
        </>
      )}
      {kind === "venue" && (
        <>
          <g transform={`translate(${venue.x} ${venue.y})`}>
            <path d="M0 0c-9-9-14-14-14-21a14 14 0 0 1 28 0c0 7-5 12-14 21z" fill="#000" />
            <circle cy="-21" r="4.5" fill="#fff" />
          </g>
          <You x={86} y={256} />
        </>
      )}
    </svg>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" className="h-[0.7rem] w-[0.7rem] shrink-0" aria-hidden="true">
      <path d="m6 3 5 5-5 5" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Inline "a · b · c" meta line.
function Meta({ parts, className = "" }: { parts: string[]; className?: string }) {
  return <span className={`${MUTED} ${className}`}>{parts.join(" · ")}</span>;
}

function CarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1.05rem] w-[1.05rem] shrink-0" aria-hidden="true">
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

// ---- Rider: find it ---------------------------------------------------------

function FindList({ s, go }: ScreenProps) {
  return (
    <>
      <MapView kind="pins" />
      <Sheet>
        <h4 className="text-[1.02rem] font-bold tracking-[-0.02em]">{s.find.heading}</h4>
        <ul className="mt-[0.55rem] divide-y divide-[#eeeeee]">
          {s.find.events.map((e) => {
            const body = (
              <>
                <Art kind={e.art} className="h-[2.55rem] w-[2.55rem] shrink-0 rounded-[0.6rem]" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.76rem] font-semibold leading-tight">{e.title}</span>
                  <Meta parts={[e.when, e.where]} className="mt-[0.15rem] block text-[0.64rem]" />
                </span>
              </>
            );
            return (
              <li key={e.title}>
                {e.open ? (
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="-mx-[0.4rem] flex w-[calc(100%+0.8rem)] items-center gap-[0.6rem] rounded-[0.7rem] px-[0.4rem] py-[0.5rem] text-left hover:bg-[#f3f3f3]"
                  >
                    {body}
                    <Chevron />
                  </button>
                ) : (
                  <div className="flex items-center gap-[0.6rem] py-[0.5rem]">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Sheet>
    </>
  );
}

function FindEvent({ s, go }: ScreenProps) {
  const e = s.find.event;
  return (
    <>
      <Art kind="jam" className="absolute inset-x-0 top-0 h-[36%]" />
      <BackButton onClick={() => go(0)} />
      <div className="proto-in absolute inset-x-0 bottom-0 top-[33%] flex flex-col rounded-t-[1.15rem] bg-white px-[1rem] pb-[1.35rem] pt-[1rem]">
        <h4 className="text-[1.15rem] font-bold leading-[1.15] tracking-[-0.025em]">{e.title}</h4>
        <Meta parts={[e.when, e.distance, e.price]} className="mt-[0.3rem] block text-[0.7rem]" />
        <div className="mt-[0.85rem] flex items-center justify-between border-y border-[#eeeeee] py-[0.6rem]">
          <span className="flex items-center gap-[0.45rem]">
            <Avatar initial="L" />
            <span className="text-[0.74rem] font-semibold">{e.host}</span>
          </span>
          <span className="flex items-center gap-[0.35rem]">
            <span className="flex -space-x-[0.3rem]">
              {["A", "M", "J"].map((x, i) => (
                <Avatar key={x} initial={x} i={i + 1} size="1.25rem" />
              ))}
            </span>
            <span className={`text-[0.66rem] ${MUTED}`}>{e.going}</span>
          </span>
        </div>
        <div className="mt-[0.75rem] flex items-center gap-[0.55rem] rounded-[0.75rem] bg-[#f3f3f3] px-[0.7rem] py-[0.6rem]">
          <CarIcon />
          <span className="text-[0.72rem] font-medium leading-snug">{e.ride}</span>
        </div>
        <div className="mt-auto">
          <Primary onClick={() => go(2)}>{e.cta}</Primary>
        </div>
      </div>
    </>
  );
}

function FindGoing({ s }: ScreenProps) {
  const g = s.find.going;
  const rows: { label: string; value: string; mark: "circle" | "square" | "home" }[] = [
    { label: g.pickupLabel, value: g.pickup, mark: "circle" },
    { label: s.find.event.title, value: s.find.event.when, mark: "square" },
    { label: g.homeLabel, value: g.home, mark: "home" },
  ];
  return (
    <>
      <MapView kind="route" />
      <Sheet>
        <h4 className="text-[1.02rem] font-bold tracking-[-0.02em]">{g.heading}</h4>
        <ol className="relative mt-[0.7rem]">
          <span aria-hidden="true" className="absolute bottom-[0.9rem] left-[0.36rem] top-[0.9rem] w-[0.12rem] bg-[#d9d9d9]" />
          {rows.map((r) => (
            <li key={r.label} className="relative flex items-center gap-[0.75rem] py-[0.42rem]">
              <span aria-hidden="true" className="grid h-[0.85rem] w-[0.85rem] place-items-center bg-white">
                {r.mark === "circle" && <span className="h-[0.65rem] w-[0.65rem] rounded-full border-[0.17rem] border-black" />}
                {r.mark === "square" && <span className="h-[0.6rem] w-[0.6rem] bg-black" />}
                {r.mark === "home" && <span className="h-[0.65rem] w-[0.65rem] rounded-full border-[0.17rem] border-dashed border-black" />}
              </span>
              <span className="min-w-0 flex-1 truncate text-[0.74rem] font-medium">{r.label}</span>
              <span className={`shrink-0 text-[0.7rem] ${r.mark === "home" ? MUTED : "font-semibold"}`}>{r.value}</span>
            </li>
          ))}
        </ol>
      </Sheet>
    </>
  );
}

// ---- Host: post it ----------------------------------------------------------

function HostPost({ s, go }: ScreenProps) {
  const p = s.host.post;
  const [cat, setCat] = useState(p.selected);
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[1rem] pb-[1.35rem]">
      <div className="flex h-[2.2rem] items-center justify-center border-b border-[#eeeeee] text-[0.8rem] font-semibold">{p.heading}</div>
      <Art kind="jam" className="mt-[0.8rem] h-[4.4rem] shrink-0 rounded-[0.8rem]" />
      <div className="mt-[0.7rem] space-y-[0.45rem]">
        {p.fields.map((f) => (
          <div key={f.label} className="rounded-[0.65rem] bg-[#f3f3f3] px-[0.7rem] py-[0.4rem]">
            <span className={`block text-[0.58rem] ${MUTED}`}>{f.label}</span>
            <span className="block truncate text-[0.76rem] font-medium">{f.value}</span>
          </div>
        ))}
      </div>
      <p className={`mt-[0.65rem] text-[0.58rem] ${MUTED}`}>{p.categoryLabel}</p>
      <div className="mt-[0.3rem] flex gap-[0.35rem]" role="group" aria-label={p.categoryLabel}>
        {p.categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full px-[0.75rem] py-[0.3rem] text-[0.7rem] font-semibold ${
              cat === c ? "bg-black text-white" : "bg-white text-black shadow-[inset_0_0_0_0.09rem_#d0d0d0]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-auto">
        <Primary onClick={() => go(1)}>{p.cta}</Primary>
      </div>
    </div>
  );
}

function HostReach({ s, go }: ScreenProps) {
  const r = s.host.reach;
  return (
    <>
      <MapView kind="radius" />
      <BackButton onClick={() => go(0)} />
      <Sheet>
        <h4 className="text-[1.02rem] font-bold tracking-[-0.02em]">{r.heading}</h4>
        <dl className="mt-[0.45rem]">
          {r.rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between border-b border-[#eeeeee] py-[0.5rem] text-[0.74rem]">
              <dt className={MUTED}>{row.label}</dt>
              <dd className="font-semibold">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-[0.55rem] text-[0.66rem] leading-snug ${MUTED}`}>{r.note}</p>
        <div className="mt-[0.8rem]">
          <Primary onClick={() => go(2)}>{r.cta}</Primary>
        </div>
      </Sheet>
    </>
  );
}

function HostEvent({ s }: ScreenProps) {
  const e = s.host.event;
  const share = Math.round((Number(e.riding) / Number(e.going)) * 100);
  return (
    <div className="proto-in absolute inset-x-0 bottom-0 top-[2.3rem] flex flex-col px-[1rem] pb-[1.35rem]">
      <h4 className="mt-[0.5rem] text-[1.15rem] font-bold tracking-[-0.025em]">{e.heading}</h4>
      <div className="mt-[0.6rem] flex items-center gap-[0.6rem]">
        <Art kind="jam" className="h-[2.4rem] w-[2.4rem] shrink-0 rounded-[0.6rem]" />
        <span className="min-w-0">
          <span className="block truncate text-[0.76rem] font-semibold">{s.find.event.title}</span>
          <Meta parts={[s.find.event.when, s.find.event.price]} className="block text-[0.64rem]" />
        </span>
      </div>
      <div className="mt-[0.9rem] grid grid-cols-2 gap-[0.5rem]">
        {[
          [e.going, e.goingLabel],
          [e.riding, e.ridingLabel],
        ].map(([n, l]) => (
          <div key={l} className="rounded-[0.8rem] bg-[#f3f3f3] px-[0.75rem] py-[0.65rem]">
            <span className="block text-[1.7rem] font-bold leading-none tracking-[-0.04em]">{n}</span>
            <span className={`mt-[0.3rem] block text-[0.64rem] leading-tight ${MUTED}`}>{l}</span>
          </div>
        ))}
      </div>
      <div className="mt-[0.75rem] h-[0.35rem] overflow-hidden rounded-full bg-[#e6e6e6]" aria-hidden="true">
        <div className="h-full rounded-full bg-black" style={{ width: `${share}%` }} />
      </div>
      <div className="mt-[1rem] flex items-center gap-[0.5rem] border-t border-[#eeeeee] pt-[0.8rem]">
        <span className="flex -space-x-[0.3rem]">
          {["A", "M", "J", "S"].map((x, i) => (
            <Avatar key={x} initial={x} i={i} size="1.55rem" />
          ))}
        </span>
        <span className={`text-[0.66rem] ${MUTED}`}>
          {e.going} {e.goingLabel}
        </span>
      </div>
      <div className="mt-auto flex items-center gap-[0.55rem] rounded-[0.75rem] px-[0.7rem] py-[0.6rem] shadow-[inset_0_0_0_0.07rem_#e3e3e3]">
        <svg viewBox="0 0 16 16" className="h-[0.85rem] w-[0.85rem] shrink-0" aria-hidden="true">
          <rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="#000" strokeWidth="1.6" />
          <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="text-[0.7rem] font-medium">{e.plan}</span>
      </div>
    </div>
  );
}

// ---- Rider: get there together ------------------------------------------------

function TogetherChoose({ s, go }: ScreenProps) {
  const c = s.together.choose;
  return (
    <>
      <MapView kind="venue" />
      <Sheet>
        <div className="flex items-center gap-[0.55rem]">
          <Art kind="jam" className="h-[2.1rem] w-[2.1rem] shrink-0 rounded-[0.55rem]" />
          <span className="min-w-0">
            <span className="block truncate text-[0.72rem] font-semibold">{s.find.event.title}</span>
            <Meta parts={[s.find.event.when, s.find.event.distance]} className="block text-[0.62rem]" />
          </span>
        </div>
        <h4 className="mt-[0.85rem] text-[1.02rem] font-bold tracking-[-0.02em]">{c.heading}</h4>
        <div className="mt-[0.55rem] space-y-[0.45rem]">
          {c.options.map((o) => (
            <button
              key={o.key}
              type="button"
              onClick={() => go(o.key === "crew" ? 1 : 2)}
              className="flex w-full items-center gap-[0.65rem] rounded-[0.85rem] px-[0.7rem] py-[0.6rem] text-left shadow-[inset_0_0_0_0.09rem_#e0e0e0] hover:bg-[#f6f6f6] hover:shadow-[inset_0_0_0_0.09rem_#000]"
            >
              <span aria-hidden="true" className="grid h-[1.9rem] w-[1.9rem] shrink-0 place-items-center rounded-full bg-[#f0f0f0]">
                <svg viewBox="0 0 24 24" className="h-[1rem] w-[1rem]">
                  {o.key === "crew" ? (
                    <g fill="#000">
                      <circle cx="9" cy="8" r="3.2" />
                      <circle cx="16.5" cy="9" r="2.6" />
                      <path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5zM15.5 19c0-1.8-.6-3.3-1.7-4.4.8-.4 1.7-.6 2.7-.6 2.8 0 4.5 1.9 4.5 5z" />
                    </g>
                  ) : (
                    <g fill="#000">
                      <circle cx="12" cy="8" r="3.4" />
                      <path d="M5.5 19.5c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6z" />
                    </g>
                  )}
                </svg>
              </span>
              <span className="flex-1">
                <span className="block text-[0.8rem] font-semibold">{o.title}</span>
                <span className={`block text-[0.64rem] ${MUTED}`}>{o.detail}</span>
              </span>
              <Chevron />
            </button>
          ))}
        </div>
      </Sheet>
    </>
  );
}

function TogetherCrew({ s, go }: ScreenProps) {
  const c = s.together.crew;
  const [done, setDone] = useState(false);
  return (
    <>
      <MapView kind="crew" />
      <BackButton onClick={() => go(0)} />
      <Sheet>
        <div className="flex items-center gap-[0.55rem]">
          <span className="flex -space-x-[0.3rem]">
            <Avatar initial="A" i={1} />
            <Avatar initial="S" i={2} />
          </span>
          <h4 className="text-[0.95rem] font-bold tracking-[-0.02em]">{c.names}</h4>
        </div>
        <p className={`mt-[0.45rem] text-[0.7rem] ${MUTED}`}>{c.detail}</p>
        <div className="mt-[0.85rem]">
          <Primary onClick={() => setDone(true)} done={done}>
            {done ? c.done : c.cta}
          </Primary>
        </div>
      </Sheet>
    </>
  );
}

function TogetherSolo({ s, go }: ScreenProps) {
  const c = s.together.solo;
  const [on, setOn] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <>
      <MapView kind="solo" />
      <BackButton onClick={() => go(0)} />
      <Sheet>
        <div className="flex items-center gap-[0.55rem]">
          <span className="flex -space-x-[0.3rem]">
            {c.people.map((p, i) => (
              <Avatar key={p.name} initial={p.initial} i={i + 1} />
            ))}
          </span>
          <span className="min-w-0">
            <span className={`block text-[0.62rem] ${MUTED}`}>{c.heading}</span>
            <span className="block text-[0.9rem] font-bold tracking-[-0.02em]">{c.people.map((p) => p.name).join(", ")}</span>
          </span>
        </div>
        <p className={`mt-[0.45rem] text-[0.68rem] ${MUTED}`}>{c.shared}</p>
        <p className="mt-[0.55rem] flex items-center gap-[0.4rem] text-[0.72rem] font-medium">
          <svg viewBox="0 0 16 16" className="h-[0.85rem] w-[0.85rem] shrink-0" aria-hidden="true">
            <circle cx="8" cy="8" r="7.2" fill={GREEN} />
            <path d="M4.6 8.3 7 10.6 11.4 5.8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {c.verified}
        </p>
        <div className="mt-[0.5rem] flex items-center justify-between border-y border-[#eeeeee] py-[0.5rem]">
          <span id="ue-ride-with-women" className="text-[0.74rem] font-medium">
            {c.toggle}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-labelledby="ue-ride-with-women"
            onClick={() => setOn((v) => !v)}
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
        </div>
        <div className="mt-[0.75rem]">
          <Primary onClick={() => setDone(true)} done={done}>
            {done ? c.done : c.cta}
          </Primary>
        </div>
      </Sheet>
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
  const phase = roadmap[tab];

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
  const notes = sample.notes[tab];
  const lightBar = tab === 0 && step === 1; // status bar sits over the event artwork

  return (
    <div className="flex flex-col items-center">
      <div
        role="tablist"
        aria-label="Follow the sample event"
        className="flex max-w-full flex-wrap justify-center gap-1 rounded-[22px] bg-white p-1 shadow-[inset_0_0_0_1px_var(--color-line)] sm:rounded-full"
      >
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

      <div
        id="ue-panel"
        role="tabpanel"
        aria-labelledby={`ue-tab-${tab}`}
        className="mt-8 grid w-full max-w-[52rem] items-center gap-8 md:grid-cols-[auto_minmax(0,22rem)] md:justify-center md:gap-14"
      >
        <div className="flex justify-center">
          <PhoneFit>
            <div className={phoneFrameClass}>
              <div
                ref={screenRef}
                key={`${tab}-${step}`}
                tabIndex={-1}
                role="region"
                aria-roledescription="prototype screen"
                aria-label={screens[step]?.caption ?? phase.name}
                aria-describedby="ue-mockup"
                className="absolute inset-0 overflow-hidden bg-white text-black focus:outline-none"
              >
                <StatusBar label={sample.sampleLabel} light={lightBar} />
                <Screen s={sample} go={go} />
                <HomeIndicator />
              </div>
            </div>
          </PhoneFit>
        </div>
        {screens[step] && (
          <p id="ue-mockup" className="sr-only" aria-live="polite">
            Example screen {step + 1} of {screens.length}: {screens[step].mockup}
          </p>
        )}

        <div>
          <p className="text-[0.8rem] text-steel">{phase.phase}</p>
          <h3 className="display-md mt-1 text-[1.35rem]">{phase.name}</h3>
          <p className="mt-2 text-[0.95rem] leading-[1.5] text-ink">{phase.userValue}</p>
          {screens.length > 0 && (
            <ol aria-label="Screens" className="mt-5 space-y-2">
              {screens.map((sc, j) => (
                <li key={sc.caption}>
                  <button
                    type="button"
                    aria-current={j === step ? "step" : undefined}
                    onClick={() => setStep(j)}
                    className={`flex w-full gap-3 rounded-2xl px-4 py-3 text-left transition-colors ${
                      j === step ? "bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_-6px_rgba(0,0,0,0.12)]" : "hover:bg-white/60"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-[0.1rem] grid h-6 w-6 shrink-0 place-items-center rounded-full text-[0.75rem] font-semibold ${
                        j === step ? "bg-ink text-white" : "bg-white text-steel shadow-[inset_0_0_0_1px_var(--color-line)]"
                      }`}
                    >
                      {j + 1}
                    </span>
                    <span>
                      <span className={`block text-[0.95rem] font-semibold tracking-[-0.01em] ${j === step ? "text-ink" : "text-ink/80"}`}>
                        {sc.caption}
                      </span>
                      {notes[j] && <span className="mt-0.5 block text-[0.85rem] leading-[1.45] text-steel">{notes[j]}</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
