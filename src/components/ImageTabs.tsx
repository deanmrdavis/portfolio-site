"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

type Item = { label: string; src: string; alt: string; caption: string };

// Several pictures in one full-width frame: pick a name to see that picture large.
// Keeps every picture readable without stacking them all down the page.
export function ImageTabs({ label, items }: { label: string; items: Item[] }) {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const loaded = useRef(false);
  const id = useId();
  const item = items[on];

  function onKeyDown(e: KeyboardEvent) {
    const last = items.length - 1;
    const to = { ArrowRight: on === last ? 0 : on + 1, ArrowLeft: on === 0 ? last : on - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setOn(to);
    tabs.current[to]?.focus();
  }

  // Once the first picture has loaded, fetch the rest so switching is instant.
  function preload() {
    if (loaded.current) return;
    loaded.current = true;
    items.slice(1).forEach((i) => (new Image().src = i.src));
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
        {items.map((i, n) => (
          <button
            key={i.label}
            ref={(el) => { tabs.current[n] = el; }}
            type="button"
            role="tab"
            id={`${id}-t${n}`}
            aria-selected={n === on}
            aria-controls={`${id}-p`}
            tabIndex={n === on ? 0 : -1}
            onClick={() => setOn(n)}
            className={`rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${n === on ? "bg-ink text-white" : "bg-mist text-ink hover:bg-line"}`}
          >
            {i.label}
          </button>
        ))}
      </div>
      <figure role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${on}`} className="mt-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.src} alt={item.alt} loading="lazy" onLoad={preload} className="aspect-[4/3] w-full rounded-2xl bg-mist object-cover" />
        <figcaption className="mt-2.5 text-[0.95rem] text-steel sm:min-h-[1.5em]">{item.caption}</figcaption>
      </figure>
    </div>
  );
}
