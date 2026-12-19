import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import {
  CareSection,
  CeremonySection,
  FootstepsSection,
  GardenerSection,
  OpeningSection,
  ShowerSection,
  TeachingSection,
  VoiceSection,
} from "@/components/sections/uttaradhikari/Uttaradhikari";
import { UTTARA_TONES } from "@/constants/uttaradhikari";
import { UTTARADHIKARI_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Uttaradhikari",
  description: "Ma Srikeerthi, daughter and disciple of H.H. Sadguru Sri Sri Sri Sai Kumarji, endorsed as the Uttaradhikari of Sai Geetha Ashram on 31 January 2010.",
};

/** Uttaradhikari: plain text and the real photographs, no 3D petals (client, 2026-12-19). */
export default function Uttaradhikari() {
  return (
    <>
      <PageLoader stages={UTTARADHIKARI_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/uttaradhikari" />
      <main>
        <OpeningSection />
        <GardenerSection />
        <VoiceSection />
        <CeremonySection />
        <ShowerSection />
        <TeachingSection />
        <CareSection />
        <FootstepsSection />
      </main>
      <PlainContact background={UTTARA_TONES.kumkum} current="/uttaradhikari" />
    </>
  );
}
