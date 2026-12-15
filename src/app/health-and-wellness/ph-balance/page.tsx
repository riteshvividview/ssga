import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { SyncFooter } from "@/components/sections/sync/Earth";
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
      <div className="bg-[#1d3a2a]">
        <SyncFooter tone="#1d3a2a" lead={false} />
      </div>
    </>
  );
}
