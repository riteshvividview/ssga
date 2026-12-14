import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { GardenSection, NightSection } from "@/components/sections/about/Garden";
import { WheelSection } from "@/components/sections/about/Wheel";
import { ABOUT_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "About us",
  description: "Sai Geetha Ashram, founded in 1987 by H.H. Sadguru Sri Sri Sri Sai Kumarji: a green garden of over 500 rare plants and trees, and its six sacred places.",
};

/** About us: one day at the Ashram. Morning over the garden, six places, lamps at night. */
export default function AboutUs() {
  return (
    <>
      <PageLoader stages={ABOUT_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/about-us" />
      <main>
        <GardenSection />
        <WheelSection />
      </main>
      <NightSection />
    </>
  );
}
