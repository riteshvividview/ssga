import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlainPage } from "@/components/layout/PlainPage";
import { Festival } from "@/components/sections/utsava/FestivalPages";
import { FESTIVAL_PAGES, festival } from "@/constants/festivals";

export function generateStaticParams() {
  return FESTIVAL_PAGES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/festivals/[slug]">): Promise<Metadata> {
  const f = festival((await params).slug);
  return f ? { title: f.name, description: f.tagline ?? f.significance[0] } : {};
}

export default async function Page({ params }: PageProps<"/festivals/[slug]">) {
  const f = festival((await params).slug);
  if (!f) notFound();
  return (
    <PlainPage current="/festivals" foot={f.tone.deep}>
      <Festival f={f} />
    </PlainPage>
  );
}
