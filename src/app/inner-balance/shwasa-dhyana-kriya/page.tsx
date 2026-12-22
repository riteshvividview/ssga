import { GuidelineGroups } from "@/components/sections/inner/InnerBalance";
import { IB_ROUTES } from "@/constants/innerBalance";
import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { SdkBreath, SdkDeepToPearl, SdkHandInHand, SdkInitiation, SdkPearlToSea, SdkRetreat } from "@/components/sections/inner/SubPages";
import { PlainContact } from "@/components/sections/PlainContact";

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
        <GuidelineGroups register={IB_ROUTES.register} />
        <SdkPearlToSea />
        <SdkRetreat />
      </main>
      <PlainContact background="#0f2b33" current="/inner-balance" />
    </>
  );
}
