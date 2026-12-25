import Link from "next/link";
import type { Project } from "@/content/types";
import { PlayButton } from "./GamePlayer";

// Homepage feature for a playable project: one wide tile with a label, a title, a sentence and two buttons.
export function GameFeature({ project, label, title, text }: { project: Project; label: string; title: string; text: string }) {
  if (!project.game) return null;
  return (
    <section aria-labelledby="play" className="mx-auto mt-32 max-w-site px-6">
      <div className="group overflow-hidden rounded-[28px] bg-mist text-center">
        <div className="px-8 pt-14 sm:pt-20">
          <p className="text-[0.95rem] text-steel">{label}</p>
          <h2 id="play" className="display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)]">{title}</h2>
          <p className="mx-auto mt-3 max-w-[44ch] text-[1.15rem] text-steel">{text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <PlayButton href={project.game.src} page={`/${project.slug}`} className="btn btn-primary">Play the game</PlayButton>
            <Link href={`/${project.slug}`} className="btn btn-secondary">See how it was made</Link>
          </div>
        </div>
        <Link href={`/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block px-6 pt-10 sm:px-14 sm:pt-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt=""
            loading="lazy"
            className="aspect-[16/10] w-full rounded-t-xl object-cover object-top shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] transition-transform duration-700 group-hover:-translate-y-1 motion-reduce:transition-none md:aspect-[16/6.65]"
          />
        </Link>
      </div>
    </section>
  );
}
