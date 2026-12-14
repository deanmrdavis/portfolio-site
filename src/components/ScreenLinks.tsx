"use client";

import type { ConceptScreen } from "@/content/types";

// A roadmap card's example screens, as links that open that screen in the prototype above.
// The prototype listens for the "concept-prototype:show" event. Without JS, the link still
// scrolls to the prototype.
export const SHOW_SCREEN_EVENT = "concept-prototype:show";

export function ScreenLinks({ screens, tab, dark = false, label }: { screens: ConceptScreen[]; tab: number; dark?: boolean; label: string }) {
  return (
    <ol aria-label={`Example screens for ${label}`} className={`mt-2 divide-y rounded-2xl ${dark ? "divide-white/15 bg-white/10" : "divide-line bg-white"}`}>
      {screens.map((sc, j) => (
        <li key={sc.caption}>
          <a
            href="#prototype"
            onClick={() => window.dispatchEvent(new CustomEvent(SHOW_SCREEN_EVENT, { detail: { tab, step: j } }))}
            className={`group flex items-baseline gap-3 rounded-2xl px-4 py-2.5 text-[0.92rem] font-medium tracking-[-0.01em] ${dark ? "hover:bg-white/10" : "hover:bg-[#ececef]"}`}
          >
            <span aria-hidden="true" className={`w-3 shrink-0 text-[0.8rem] font-semibold ${dark ? "text-white/60" : "text-steel"}`}>
              {j + 1}
            </span>
            <span className="flex-1">
              {sc.caption}
              <span className="sr-only">. Open this screen in the prototype. Example screen: {sc.mockup}</span>
            </span>
            <span aria-hidden="true" className={`transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none ${dark ? "text-white/60" : "text-steel"}`}>
              ›
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
