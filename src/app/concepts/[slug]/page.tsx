import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { concepts, getConcept } from "@/content/concepts";
import { ConceptPage } from "@/components/ConceptPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return concepts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getConcept((await params).slug);
  if (!c) return {};
  const cover = c.onePagers[0];
  return {
    title: c.title,
    description: c.tagline,
    openGraph: {
      title: `${c.title} | Dean Davis`,
      description: c.tagline,
      url: `/concepts/${c.slug}`,
      type: "article",
      ...(cover ? { images: [{ url: cover.og, width: 1200, height: 630, alt: cover.alt }] } : {}),
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = getConcept((await params).slug);
  if (!c) notFound();
  return <ConceptPage concept={c} />;
}
