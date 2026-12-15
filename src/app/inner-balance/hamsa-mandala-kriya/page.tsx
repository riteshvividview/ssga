import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { HmkDawnToSea, HmkDeepToDawn, HmkJourney, HmkRetreat, HmkRising, HmkTattvam } from "@/components/sections/inner/SubPages";
import { SyncFooter } from "@/components/sections/sync/Earth";
import { IB_TONES } from "@/constants/innerBalance";

export const metadata: Metadata = {
  title: "Hamsa Mandala Kriya",
  description: "Hamsa Mandala Kriya at Sai Geetha Ashram: the chakras, the 18 step meditation within a Mandala, and Tattvam Asi.",
};

export default function HamsaMandalaKriya() {
  return (
    <>
      <PageLoader stages={[]} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/inner-balance" />
      <main>
        <HmkRising />
        <HmkDeepToDawn />
        <HmkJourney />
        <HmkTattvam />
        <HmkDawnToSea />
        <HmkRetreat />
      </main>
      <div className="bg-[#0f2b33]">
        <SyncFooter tone={IB_TONES.sea} lead={false} />
      </div>
    </>
  );
}
