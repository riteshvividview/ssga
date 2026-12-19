import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { AshramsSection, BlessedSection, ForestSection, MasterSection, UnseenHandSection } from "@/components/sections/our-master/OurMaster";
import { PlainContact } from "@/components/sections/PlainContact";
import { MASTER_TONES } from "@/constants/ourMaster";
import { MASTER_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Our Master",
  description: "The life of H.H. Sadguru Sri Sri Sri Sai Kumarji: the unseen hand, the forests of Kerala, and the two ashrams he founded.",
};

/** Our Master: his story in plain text and pictures, no 3D (client, 2026-12-19). */
export default function OurMasterPage() {
  return (
    <>
      <PageLoader stages={MASTER_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/our-master" />
      <main>
        <MasterSection />
        <BlessedSection />
        <UnseenHandSection />
        <ForestSection />
        <AshramsSection />
      </main>
      <PlainContact background={MASTER_TONES.close} current="/our-master" />
    </>
  );
}
