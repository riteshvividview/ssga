import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { DawnToSea, DeepToDawn, DeepToPearl, Dimensions, Dive, MandalaJourney, Musk, PearlToDeep, Retreat, Shwasa, Tattvam } from "@/components/sections/inner/InnerSections";
import { SyncFooter } from "@/components/sections/sync/Earth";
import { IB_TONES } from "@/constants/innerBalance";
import { INNER_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Inner Balance Programs",
  description: "Shwasa Dhyana Kriya and Hamsa Mandala Kriya at Sai Geetha Ashram: a second and a third dimensional awakening.",
};

/** Inner Balance: a dive within, from still water to light and sound. */
export default function InnerBalance() {
  return (
    <>
      <PageLoader stages={INNER_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/inner-balance" />
      <main>
        <Dive />
        <Dimensions />
        <DeepToPearl />
        <Shwasa />
        <PearlToDeep />
        <Musk />
        <DeepToDawn />
        <MandalaJourney />
        <Tattvam />
        <DawnToSea />
        <Retreat />
      </main>
      <div className="bg-[#0f2b33]">
        <SyncFooter tone={IB_TONES.sea} lead={false} />
      </div>
    </>
  );
}
