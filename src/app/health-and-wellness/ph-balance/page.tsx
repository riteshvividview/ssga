import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { PhAcid, PhEffects, PhHero, PhIntro, PhJoin, PhMore } from "@/components/sections/health/ProgramPages";

export const metadata: Metadata = { title: "pH gut Balance · The Curing Tree", description: "pH gut Balance: a deep cleansing, Acid-Alkaline balance program at The Curing Tree." };

export default function PhBalance() {
  return (
    <>
      <PageLoader stages={[]} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/health-and-wellness" />
      <main>
        <PhHero />
        <PhIntro />
        <PhAcid />
        <PhEffects />
        <PhMore />
        <PhJoin />
      </main>
      <PlainContact background="#1d3a2a" current="/health-and-wellness" />
      <div className="bg-[#1d3a2a]"> 
      </div>
    </>
  );
}
