import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { SdkBreath, SdkDeepToPearl, SdkHandInHand, SdkInitiation, SdkPearlToSea, SdkRetreat } from "@/components/sections/inner/SubPages";
import { SyncFooter } from "@/components/sections/sync/Earth";
import { IB_TONES } from "@/constants/innerBalance";

export const metadata: Metadata = {
  title: "Shwasa Dhyana Kriya",
  description: "Shwasa Dhyana Kriya at Sai Geetha Ashram: a structured cleansing and guided meditation, a 3.5 day weekend retreat.",
};

export default function ShwasaDhyanaKriya() {
  return (
    <>
      <PageLoader stages={[]} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/inner-balance" />
      <main>
        <SdkBreath />
        <SdkDeepToPearl />
        <SdkInitiation />
        <SdkHandInHand />
        <SdkPearlToSea />
        <SdkRetreat />
      </main>
      <div className="bg-[#0f2b33]">
        <SyncFooter tone={IB_TONES.sea} lead={false} />
      </div>
    </>
  );
}
