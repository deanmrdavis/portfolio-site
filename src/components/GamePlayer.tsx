"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

// Click-to-play window for a browser game (The Drop). Nothing from the game loads until
// the visitor asks for it. Phones, tablets and narrow windows get the game in its own tab,
// which is also what happens without JavaScript, because the button is a normal link.
const START = "game-player:start";
const CAN_EMBED = "(min-width: 768px) and (pointer: fine)";

// On the game's own page the button starts the window there. Anywhere else, pass `page` and it
// goes to that page and starts the window on arrival.
export function PlayButton({ href, page, className, children }: { href: string; page?: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  function onClick(e: MouseEvent) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || !window.matchMedia(CAN_EMBED).matches) return;
    e.preventDefault();
    if (page) router.push(`${page}#play`);
    else window.dispatchEvent(new Event(START));
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
      {children}
    </a>
  );
}

export function GamePlayer({ src, title, image, imageAlt }: { src: string; title: string; image: string; imageAlt: string }) {
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const start = () => setPlaying(true);
    window.addEventListener(START, start);
    if (window.location.hash === "#play" && window.matchMedia(CAN_EMBED).matches) {
      // Drop the hash so a reload shows the page, not the game.
      window.history.replaceState(window.history.state, "", window.location.pathname);
      start();
    }
    return () => window.removeEventListener(START, start);
  }, []);

  // Bring the window fully into view and give it the keyboard.
  useEffect(() => {
    if (!playing) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    frame.current?.focus({ preventScroll: true });
  }, [playing]);

  function fullScreen() {
    const el = frame.current;
    if (el?.requestFullscreen) {
      el.requestFullscreen().then(() => el.focus()).catch(() => window.open(src, "_blank", "noopener"));
    } else {
      window.open(src, "_blank", "noopener");
    }
  }

  if (!playing) {
    return (
      <PlayButton href={src} className="group relative block overflow-hidden rounded-[28px] bg-mist px-6 pt-10 sm:px-14 sm:pt-16">
        <span className="sr-only">Play the game</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={imageAlt} className="w-full rounded-t-xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]" />
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-105 motion-reduce:transition-none sm:h-20 sm:w-20">
            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-[8%] h-1/2 w-1/2"><path d="M7 4.5v15l12-7.5z" /></svg>
          </span>
        </span>
      </PlayButton>
    );
  }

  return (
    <div ref={box} className="scroll-mt-20">
      <iframe
        ref={frame}
        src={src}
        title={title}
        allow="fullscreen; autoplay"
        onLoad={() => frame.current?.focus({ preventScroll: true })}
        className="block h-[min(640px,calc(100svh-10rem))] min-h-[460px] w-full rounded-[28px] bg-mist"
      />
      <div className="mt-4 flex justify-center gap-3">
        <button type="button" onClick={fullScreen} className="btn btn-primary">Full screen</button>
        <button type="button" onClick={() => setPlaying(false)} className="btn btn-secondary">Close the game</button>
      </div>
    </div>
  );
}
