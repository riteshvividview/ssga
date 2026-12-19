import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { AboutTree, Benefits, FourStages, Programmes, ReachTheTree, RenewRelaxRejoice, Welcome, WhyCleanse, bodyFace } from "@/components/sections/health/CuringTree";
import { HW_TONES } from "@/constants/healthWellness";
import { HEALTH_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Health & Wellness",
  description: "The Curing Tree, Sai Geetha Ashram's wellness centre: signature programmes of 3, 7 and 14 days.",
};

/** Health & Wellness: The Curing Tree, in the look of its own site. */
export default function HealthAndWellness() {
  return (
    <>
      <PageLoader stages={HEALTH_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/health-and-wellness" />
      <main className={bodyFace}>
        <Welcome />
        <AboutTree />
        <Programmes />
        <RenewRelaxRejoice />
        <WhyCleanse />
        <Benefits />
        <FourStages />
        <ReachTheTree />
      </main>
      <PlainContact background={HW_TONES.brown} current="/health-and-wellness" />
    </>
  );
}
