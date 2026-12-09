// Phone frame shared by the concept prototypes. Same size as RecapPrototype's frame.
export const phoneFrameClass =
  "relative aspect-[9/19] w-[min(300px,82vw)] md:w-[max(250px,min(280px,calc((100svh-300px)*9/19)))] select-none overflow-hidden rounded-[44px] border-[10px] border-[#111113] bg-[#0b0b0c] text-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]";

export function SampleLabel({ text }: { text: string }) {
  return (
    <p className="pointer-events-none absolute inset-x-0 bottom-3 z-20 text-center text-[0.62rem] tracking-[0.02em] text-white/60">
      {text}
    </p>
  );
}
