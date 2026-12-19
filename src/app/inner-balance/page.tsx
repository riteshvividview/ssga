import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { GuidelineGroups, HamsaMandala, Opening, Meaning, PhotoCredits, ShwasaDhyana, TattTvamAsi } from "@/components/sections/inner/InnerBalance";
import { IB_TONES } from "@/constants/innerBalance";
import { INNER_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Inner Balance",
  description: "Discover within, awaken consciousness, experience harmony: Shwasa Dhyana Kriya and Hamsa Mandala Kriya at Sai Geetha Ashram.",
};

/** Inner Balance: the meaning, the two kriyas and the guidelines. */
export default function InnerBalance() {
  return (
    <>
      <PageLoader stages={INNER_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/inner-balance" />
      <main>
        <Opening />
        <Meaning />
        <ShwasaDhyana />
        <HamsaMandala />
        <TattTvamAsi />
        <GuidelineGroups />
        <PhotoCredits />
      </main>
      <PlainContact background={IB_TONES.sea} current="/inner-balance" />
    </>
  );
}
