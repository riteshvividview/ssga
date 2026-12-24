import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { SYNC_PLAIN_TONES, SyncOpening, VskWay } from "@/components/sections/sync/SyncPlain";

export const metadata: Metadata = {
  title: "Sync with Nature",
  description: "In the embrace of trees and the rhythm of breath: Vriksha Shwasa Kriya, with Plug-in, at Sai Geetha Ashram.",
};

const NO_STAGES: readonly string[] = [];

/** Sync with Nature, made simple: one photograph, the breath, and Vriksha Shwasa Kriya (with Plug-in). */
export default function SyncWithNature() {
  return (
    <>
      <PageLoader stages={NO_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/sync-with-nature" />
      <main>
        <SyncOpening />
        <VskWay />
      </main>
      <PlainContact background={SYNC_PLAIN_TONES.leaf} current="/sync-with-nature" />
    </>
  );
}
