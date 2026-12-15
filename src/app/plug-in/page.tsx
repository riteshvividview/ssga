import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { RootsSection, SyncFooter } from "@/components/sections/sync/Earth";
import { suppliedSyncPhotos } from "@/lib/syncPhotos";
import { PLUG_IN_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Plug-in",
  description: "Plug-in, tree bathing at Sai Geetha Ashram: mindful walks and deep breathing under the green canopy. Have a date with a tree.",
};

/** Plug-in: under the ground, along the wood-wide-web. */
export default function PlugIn() {
  const photos = suppliedSyncPhotos();
  return (
    <>
      <PageLoader stages={PLUG_IN_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/sync-with-nature" />
      <main>
        <RootsSection photos={photos} />
      </main>
      <SyncFooter lead={false} />
    </>
  );
}
