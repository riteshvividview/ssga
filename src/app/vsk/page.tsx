import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PracticeSection, SyncFooter } from "@/components/sections/sync/Earth";
import { EvidentSection, OriginSection, RechargeSection, ScienceSection, VskOpening } from "@/components/sections/sync/Light";
import { SYNC_TONES } from "@/constants/syncWithNature";
import { suppliedSyncPhotos } from "@/lib/syncPhotos";
import { VSK_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Vriksha Shwasa Kriya",
  description: "Vriksha Shwasa Kriya (VSK), introduced by H.H. Sadguru Sri Sri Sri Sai Kumarji in 1967: Touch the Tree, Feel the Sun, Inhale, Exhale.",
};

/** VSK: from the sun in the leaves down the trunk to the roots. */
export default function Vsk() {
  const photos = suppliedSyncPhotos();
  return (
    <>
      <PageLoader stages={VSK_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/sync-with-nature" />
      <main>
        <VskOpening />
        <RechargeSection photos={photos} />
        <OriginSection />
        <ScienceSection />
        <EvidentSection />
        <PracticeSection photos={photos} />
      </main>
      <SyncFooter tone={SYNC_TONES.leaf} register />
    </>
  );
}
