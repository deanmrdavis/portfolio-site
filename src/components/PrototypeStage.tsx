"use client";

import { useRef } from "react";
import { PhoneFit, phoneFrameClass } from "./Phone";

// The shared presentation for concept prototypes (set 2026-12-16, first used by Uber Events):
// tabs above (one per roadmap card or phase), the phone on the left, and on the right a step
// list that names each screen with one line on what to notice. Clicking a step jumps to it.
// On phones the step list sits under the phone. The screen itself is passed in as children.

export type StageStep = { caption: string; note?: string };
export type StageTab = {
  label: string; // tab text
  kicker?: string; // small line above the name, e.g. "At launch · 01" or "Phase 1"
  name: string;
  value?: string; // one line under the name, e.g. the phase's user value
  steps: StageStep[];
};

export function PrototypeStage({
  id,
  tabs,
  tab,
  step,
  onTab,
  onStep,
  tablistLabel,
  screenLabel,
  description,
  dark = false,
  screenRef,
  compactTabs = false,
  children,
}: {
  id: string;
  tabs: StageTab[];
  tab: number;
  step: number;
  onTab: (i: number) => void;
  onStep: (j: number) => void;
  tablistLabel: string;
  screenLabel: string;
  description?: string; // screen-reader description of the current screen
  dark?: boolean; // dark screen background
  screenRef?: React.RefObject<HTMLDivElement | null>;
  compactTabs?: boolean; // tighter tab padding so short labels ("Phase 1" to "Phase 4") fit one row on phones
  children: React.ReactNode;
}) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = tabs[tab];
  const pick = (i: number, focus = false) => {
    onTab(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  return (
    <div className="flex flex-col items-center">
      {tabs.length > 1 && (
        <div
          role="tablist"
          aria-label={tablistLabel}
          className="flex max-w-full flex-wrap justify-center gap-1 rounded-[22px] bg-white p-1 shadow-[inset_0_0_0_1px_var(--color-line)] sm:rounded-full"
        >
          {tabs.map((x, i) => (
            <button
              key={x.label}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === tab}
              aria-controls={`${id}-panel`}
              tabIndex={i === tab ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => {
                const n = tabs.length;
                if (e.key === "ArrowRight") { e.preventDefault(); pick((i + 1) % n, true); }
                if (e.key === "ArrowLeft") { e.preventDefault(); pick((i - 1 + n) % n, true); }
                if (e.key === "Home") { e.preventDefault(); pick(0, true); }
                if (e.key === "End") { e.preventDefault(); pick(n - 1, true); }
              }}
              className={`whitespace-nowrap rounded-full ${compactTabs ? "px-2 py-1.5 text-[0.78rem]" : "px-3 py-1.5 text-[0.82rem]"} transition-colors sm:px-4 sm:text-[0.9rem] ${
                i === tab ? "bg-ink text-white" : "text-steel hover:text-ink"
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
      )}

      <div
        id={`${id}-panel`}
        role={tabs.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={tabs.length > 1 ? `${id}-tab-${tab}` : undefined}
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
                aria-label={screenLabel}
                aria-describedby={description ? `${id}-desc` : undefined}
                className={`absolute inset-0 overflow-hidden focus:outline-none ${dark ? "bg-[#101010] text-white" : "bg-white text-black"}`}
              >
                {children}
              </div>
            </div>
          </PhoneFit>
        </div>
        {description && (
          <p id={`${id}-desc`} className="sr-only" aria-live="polite">
            {description}
          </p>
        )}

        <div>
          {t.kicker && <p className="text-[0.8rem] text-steel">{t.kicker}</p>}
          <h3 className="display-md mt-1 text-[1.35rem]">{t.name}</h3>
          {t.value && <p className="mt-2 text-[0.95rem] leading-[1.5] text-ink">{t.value}</p>}
          {t.steps.length > 0 && (
            <ol aria-label="Screens" className="mt-5 space-y-2">
              {t.steps.map((sc, j) => (
                <li key={sc.caption}>
                  <button
                    type="button"
                    aria-current={j === step ? "step" : undefined}
                    onClick={() => onStep(j)}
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
                      {sc.note && <span className="mt-0.5 block text-[0.85rem] leading-[1.45] text-steel">{sc.note}</span>}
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

// Phone status bar: a quiet "Sample" label where the clock would be, the camera island,
// and generic signal, wifi and battery icons. No brand chrome.
export function StatusBar({ label, onDark = false, overArt = false }: { label: string; onDark?: boolean; overArt?: boolean }) {
  const ink = onDark || overArt ? "#fff" : "#000";
  const pill = overArt
    ? "bg-black/30 text-white"
    : onDark
      ? "bg-white/10 text-white/70"
      : "bg-white/90 text-[#5e5e5e] shadow-[0_0_0_0.06rem_#e3e3e3]";
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[2.3rem] items-center justify-between px-[1.05rem] pt-[0.15rem]">
      <span className={`rounded-full px-[0.4rem] py-[0.08rem] text-[0.48rem] font-semibold uppercase tracking-[0.12em] ${pill}`}>{label}</span>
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

export function HomeIndicator({ onDark = false }: { onDark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-[0.32rem] left-1/2 z-40 h-[0.2rem] w-[5.4rem] -translate-x-1/2 rounded-full ${onDark ? "bg-white/80" : "bg-black"}`}
    />
  );
}
