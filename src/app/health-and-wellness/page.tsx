import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { About, Fun, LeafToGrove, Morning, Phases, Programs, Register, Why } from "@/components/sections/health/HealthSections";
import { SyncFooter } from "@/components/sections/sync/Earth";
import { HW_TONES } from "@/constants/healthWellness";
import { HEALTH_STAGES } from "@/three/readiness";

export const metadata: Metadata = {
  title: "Health & Wellness",
  description: "The Curing Tree, Sai Geetha Ashram's wellness centre: cleansing and detox programs of 3, 7, 14 and 21 days.",
};

/** Health & Wellness: The Curing Tree, inside out. */
export default function HealthAndWellness() {
  return (
    <>
      <PageLoader stages={HEALTH_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/health-and-wellness" />
      <main>
        <Morning />
        <About />
        <Fun />
        <Why />
        <Programs />
        <Phases />
        <LeafToGrove />
        <Register />
      </main>
      <div className="bg-[#1d3a2a]">
        <SyncFooter tone={HW_TONES.grove} lead={false} />
      </div>
    </>
  );
}
