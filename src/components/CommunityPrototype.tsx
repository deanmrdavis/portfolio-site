"use client";

import { useState } from "react";
import type { CommunitySample } from "@/content/prototypes";
import { PhoneFit, phoneFrameClass, SampleLabel } from "./Phone";

// Community: a discussion room per episode, unlocked once you've watched it,
// plus opt-in taste matching. All content is labelled sample.
export function CommunityPrototype({ sample, title }: { sample: CommunitySample; title: string }) {
  const [view, setView] = useState<"rooms" | "room">("rooms");
  const [nudge, setNudge] = useState<number | null>(null);
  const [matching, setMatching] = useState(false);

  return (
    <PhoneFit>
    <div className={phoneFrameClass} role="region" aria-label={`${title} Community prototype`}>
      {view === "rooms" ? (
        <div key="rooms" className="proto-in absolute inset-0 overflow-y-auto px-5 pb-10 pt-8">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#ff5a5f]">Episode rooms</p>
          <p className="mt-1.5 text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em]">{sample.show}</p>
          <p className="text-[0.85rem] text-white/60">{sample.season}</p>

          <ul className="mt-4 grid grid-cols-4 gap-1.5">
            {Array.from({ length: sample.episodes }, (_, i) => i + 1).map((ep) => {
              const open = ep <= sample.watchedThrough;
              const live = ep === sample.room.episode;
              return (
                <li key={ep}>
                  <button
                    type="button"
                    onClick={() => (open ? setView("room") : setNudge(ep))}
                    aria-label={open ? `Episode ${ep} room` : `Episode ${ep}, locked until you watch it`}
                    className={`flex aspect-square w-full flex-col items-center justify-center rounded-xl text-center transition-colors ${
                      live ? "bg-[#e50914] hover:bg-[#f0222c]" : open ? "bg-white/10 hover:bg-white/15" : "bg-white/[0.04] text-white/40"
                    } ${nudge === ep ? "proto-shake" : ""}`}
                    onAnimationEnd={() => setNudge(null)}
                  >
                    <span className="text-[1.05rem] font-extrabold leading-none">{ep}</span>
                    <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.06em]">{live ? "Join" : open ? "Open" : "Locked"}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-[0.7rem] text-white/50">Episodes you've watched are open. The rest stay locked, so nothing gets spoiled.</p>
          <p className="mt-1.5 min-h-[2.4em] text-[0.72rem] leading-snug text-[#ff8a8f]" aria-live="polite">
            {nudge ? `No spoilers here. Watch episode ${nudge} to join its room.` : ""}
          </p>

          <div className="mt-2 rounded-2xl bg-white/10 p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[0.88rem] font-semibold">Taste matching</p>
                <p className="text-[0.75rem] text-white/60">Find people who loved the same shows.</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={matching}
                aria-label="Taste matching"
                onClick={() => setMatching((m) => !m)}
                className={`relative h-6 w-10 shrink-0 overflow-hidden rounded-full transition-colors ${matching ? "bg-[#e50914]" : "bg-white/25"}`}
              >
                <span className={`absolute left-0 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${matching ? "translate-x-[18px]" : "translate-x-0.5"}`} />
              </button>
            </div>
            {matching && (
              <ul className="mt-3 space-y-2">
                {sample.matching.people.map((p, i) => (
                  <li key={p.name} className="proto-in flex items-center gap-2.5" style={{ animationDelay: `${i * 90}ms` }}>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e50914] text-[0.62rem] font-bold">{p.initials}</span>
                    <span className="text-[0.78rem] leading-tight">
                      <span className="font-semibold">{p.name}</span>
                      <span className="block text-white/60">Also finished {p.alsoFinished}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : (
        <div key="room" className="proto-in absolute inset-0 flex flex-col px-5 pb-12 pt-6">
          <button type="button" onClick={() => setView("rooms")} className="self-start text-[0.8rem] text-white/70 hover:text-white">
            Back
          </button>
          <p className="mt-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#ff5a5f]">{sample.show}</p>
          <p className="text-[1.4rem] font-extrabold leading-tight tracking-[-0.03em]">Episode {sample.room.episode} room</p>
          <p className="mt-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-[0.72rem] text-white/75">
            Only people who have watched this episode can see this room.
          </p>
          <ul className="mt-4 flex-1 space-y-3 overflow-y-auto">
            {sample.room.comments.map((c, i) => (
              <li key={c.name} className="proto-in" style={{ animationDelay: `${120 + i * 120}ms` }}>
                <p className="text-[0.72rem] font-semibold text-white/60">{c.name}</p>
                <p className="mt-0.5 rounded-2xl rounded-tl-md bg-white/10 px-3 py-2 text-[0.85rem] leading-snug">{c.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-3 rounded-full bg-white/10 px-4 py-2.5 text-[0.8rem] text-white/45">Add to the conversation</div>
        </div>
      )}
      <SampleLabel text="Sample content, not real people or posts." />
    </div>
    </PhoneFit>
  );
}
