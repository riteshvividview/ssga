import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { Join, Opening, Overview, Verse } from "@/components/sections/sarva/SarvaDosha";

export const metadata: Metadata = {
  title: "Sarva Dosha Nivarana Maha Yajna",
  description: "The en-masse coconut breaking at Sai Geetha Ashram on the last Sunday of December: what it is, why, where and how.",
};

const NO_STAGES: readonly string[] = [];

export default function Page() {
  return (
    <>
      <PageLoader stages={NO_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/sarva-dosha" />
      <main>
        <Opening />
        <Verse />
        <Overview />
        <Join />
      </main>
      <PlainContact background="#24110a" current="/sarva-dosha" />
    </>
  );
}
