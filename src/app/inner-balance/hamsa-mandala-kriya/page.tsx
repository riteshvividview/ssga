import { GuidelineGroups } from "@/components/sections/inner/InnerBalance";
import { IB_ROUTES, IB_TONES } from "@/constants/innerBalance";
import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { HmkDawnToSea, HmkDeepToDawn, HmkJourney, HmkRetreat, HmkRising, HmkTattvam } from "@/components/sections/inner/SubPages";
import { PlainContact } from "@/components/sections/PlainContact";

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
        <GuidelineGroups register={IB_ROUTES.hmkRegister} tone={IB_TONES.dawn} />
        <HmkDawnToSea />
        <HmkRetreat />
      </main>
      <PlainContact background="#0f2b33" current="/inner-balance" />
    </>
  );
}
