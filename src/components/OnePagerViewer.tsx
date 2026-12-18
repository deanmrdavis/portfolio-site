"use client";

import { useEffect, useRef, useState } from "react";
import type { ConceptOnePager } from "@/content/types";

// Hero tile for a concept: the one-pager on a gray panel. Click opens it full size.
// When a concept has several focus versions, a segmented toggle switches between them.
export function OnePagerViewer({ onePagers, title }: { onePagers: ConceptOnePager[]; title: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const current = onePagers[active];

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Multi-page one-pager (since Uber DD): the hero shows page 1, the full-size view stacks
  // every page. Single-page one-pagers render exactly as before.
  const pages = current && current.pages && current.pages.length > 1 ? current.pages : null;
  const openAt = (i: number) => {
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => pageRefs.current[i]?.scrollIntoView({ block: "start" })));
  };

  if (!current) return null;

  return (
    <div>
      {onePagers.length > 1 && (
        <div role="tablist" aria-label={`${title} one-pager versions`} className="mb-6 flex justify-center">
          <div className="inline-flex rounded-full bg-mist p-1">
            {onePagers.map((o, i) => (
              <button
                key={o.file}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-1.5 text-[0.9rem] transition-colors ${i === active ? "bg-ink text-white" : "text-steel hover:text-ink"}`}
              >
                {o.focus}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-[28px] bg-mist px-6 py-10 sm:px-14 sm:py-16">
        <button
          type="button"
          onClick={() => (pages ? openAt(0) : setOpen(true))}
          className="mx-auto block w-full max-w-3xl cursor-zoom-in"
          aria-label={`Open the ${current.focus} one-pager full size`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.image}
            alt={current.alt}
            width={1280}
            height={1600}
            className="h-auto w-full rounded-xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]"
          />
        </button>
        <p className="mt-5 text-center text-[0.85rem] text-steel">
          {pages ? (
            <>
              Open full size ({pages.length} pages){" "}
              <span aria-hidden="true">·</span>{" "}
              <button type="button" onClick={() => openAt(1)} className="underline underline-offset-4 hover:text-ink">
                Go to page 2
              </button>
            </>
          ) : (
            "Open full size"
          )}
        </p>
        {current.pdf && (
          <p className="mt-2 text-center text-[0.85rem]">
            <a href={current.pdf} download className="text-steel underline underline-offset-4 hover:text-ink">
              Download the one-pager (PDF)
            </a>
          </p>
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        aria-label={`${title}: ${current.focus} one-pager`}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/80"
      >
        <div className="relative flex h-[100dvh] w-[100vw] items-start justify-center overflow-auto p-4 sm:p-10" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          {pages ? (
            <div className="flex w-full max-w-[1080px] flex-col gap-6 sm:gap-10">
              {pages.map((pg, i) => (
                <figure key={pg.file} ref={(el) => { pageRefs.current[i] = el; }} className="scroll-mt-4 sm:scroll-mt-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pg.full}
                    alt={i === 0 ? current.alt : ""}
                    width={2160}
                    height={2700}
                    className="h-auto w-full rounded-xl"
                  />
                  <figcaption className="mt-3 text-center text-[0.85rem] text-white/70">
                    Page {i + 1} of {pages.length}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={current.full} alt={current.alt} className="h-auto w-full max-w-[1080px] rounded-xl" />
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="btn fixed right-4 top-4 bg-white text-ink hover:bg-mist"
          >
            Close
          </button>
        </div>
      </dialog>
    </div>
  );
}
