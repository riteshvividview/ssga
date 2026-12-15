import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { SyncFooter } from "@/components/sections/sync/Earth";
import { Balance, DawnHero, Evident, Origin, Practice, Ritual, Science, VSK_TONES } from "@/components/sections/vsk/VskSections";
import { suppliedSyncPhotos } from "@/lib/syncPhotos";
import { VSK_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Vriksha Shwasa Kriya",
  description: "Vriksha Shwasa Kriya (VSK), introduced by H.H. Sadguru Sri Sri Sri Sai Kumarji in 1967: Touch the Tree, Feel the Sun, Inhale, Exhale.",
};

/** VSK: from the first light of dawn to practice at dusk. */
export default function Vsk() {
  const photos = suppliedSyncPhotos();
  return (
    <>
      <PageLoader stages={VSK_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/sync-with-nature" />
      <main>
        <DawnHero />
        <Ritual />
        <Origin />
        <Science />
        <Evident />
        <Balance />
        <Practice photos={photos} />
      </main>
      <SyncFooter tone={VSK_TONES.dusk} register />
    </>
  );
}
