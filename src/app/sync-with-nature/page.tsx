import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { SyncFooter } from "@/components/sections/sync/Earth";
import { BreathSection, PlugInWay, VskWay } from "@/components/sections/sync/Hub";
import { BreatheSection } from "@/components/sections/sync/Light";
import { SYNC_TONES } from "@/constants/syncWithNature";
import { SYNC_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Sync with Nature",
  description: "Breathe In Nature, Breathe Out Awareness: Vriksha Shwasa Kriya and Plug-in at Sai Geetha Ashram.",
};

/** Sync with Nature: under a breathing canopy, the two ways in (VSK and Plug-in). */
export default function SyncWithNature() {
  return (
    <>
      <PageLoader stages={SYNC_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/sync-with-nature" />
      <main>
        <BreatheSection />
        <BreathSection />
        <VskWay />
        <PlugInWay />
      </main>
      <SyncFooter tone={SYNC_TONES.light} light />
    </>
  );
}
