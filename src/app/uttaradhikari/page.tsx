import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PetalCanvas } from "@/components/sections/uttaradhikari/PetalCanvas";
import { CeremonySection, ShowerSection } from "@/components/sections/uttaradhikari/Ceremony";
import { GardenerSection, ParentSection, ThresholdSection, VoiceSection } from "@/components/sections/uttaradhikari/Opening";
import { CareSection, ContactFooter, FootstepsSection, TeachingSection } from "@/components/sections/uttaradhikari/Work";
import { UTTARA_SLOTS, type UttaraPhotos, type UttaraSlot } from "@/constants/uttaradhikari";
import { UTTARADHIKARI_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Uttaradhikari",
  description: "Ma Srikeerthi, daughter and disciple of H.H. Sadguru Sri Sri Sri Sai Kumarji, endorsed as the Uttaradhikari of Sai Geetha Ashram on 31 January 2010.",
};

/** Pictures appear by themselves once their file is in public/images/uttaradhikari/. */
const suppliedPhotos = (): UttaraPhotos =>
  Object.fromEntries(
    (Object.keys(UTTARA_SLOTS) as UttaraSlot[])
      .filter((k) => existsSync(join(process.cwd(), "public/images/uttaradhikari", UTTARA_SLOTS[k].file)))
      .map((k) => [k, true]),
  );

/** Uttaradhikari: one shower of petals that takes a new shape with every passage. */
export default function Uttaradhikari() {
  const photos = suppliedPhotos();
  return (
    <>
      <PageLoader stages={UTTARADHIKARI_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/uttaradhikari" />
      <PetalCanvas />
      <main>
        <ThresholdSection />
        <ParentSection />
        <GardenerSection />
        <VoiceSection />
        <CeremonySection />
        <ShowerSection />
        <TeachingSection photos={photos} />
        <CareSection photos={photos} />
        <FootstepsSection />
      </main>
      <ContactFooter />
    </>
  );
}
