import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { preload } from "react-dom";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { BlessedSection } from "@/components/sections/our-master/BlessedSection";
import { ClosingSection } from "@/components/sections/our-master/ClosingSection";
import { ForestSection } from "@/components/sections/our-master/ForestSection";
import { GroveSection } from "@/components/sections/our-master/GroveSection";
import { LegacySection } from "@/components/sections/our-master/LegacySection";
import { MasterSection } from "@/components/sections/our-master/MasterSection";
import { UnseenHandSection } from "@/components/sections/our-master/UnseenHandSection";
import { PHOTO_SLOTS, type PhotoSlot, type SuppliedPhotos } from "@/constants/ourMaster";
import { MASTER_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Our Master",
  description: "The life of H.H. Sadguru Sri Sri Sri Sai Kumarji: the unseen hand, the forests of Kerala, and the two ashrams he founded.",
};

const PRELOAD = [
  "/models/trees/dry-tree.glb",
  "/models/trees/forest-banyan.glb",
  "/models/trees/leaf.glb",
  "/models/trees/revival-leaves.bin",
  "/models/spiritual/shankha.glb",
  "/draco/draco_decoder.wasm",
  "/draco/draco_wasm_wrapper.js",
];

/** Photographs appear by themselves once their file is in public/images/our-master/. */
const photos: SuppliedPhotos = Object.fromEntries(
  (Object.keys(PHOTO_SLOTS) as PhotoSlot[])
    .filter((k) => existsSync(join(process.cwd(), "public/images/our-master", PHOTO_SLOTS[k].file)))
    .map((k) => [k, true]),
);

/** Our Master: one night that becomes a morning, told through the life of a tree. */
export default function OurMaster() {
  PRELOAD.forEach((href) => preload(href, { as: "fetch", crossOrigin: "anonymous" }));
  return (
    <>
      <PageLoader stages={MASTER_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/our-master" />
      <main>
        <MasterSection />
        <BlessedSection photos={photos} />
        <UnseenHandSection photos={photos} />
        <ForestSection photos={photos} />
        <LegacySection photos={photos} />
        <GroveSection />
        <ClosingSection />
      </main>
    </>
  );
}
