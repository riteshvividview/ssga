import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { Guidelines } from "@/components/sections/inner/SubPages";
import { SyncFooter } from "@/components/sections/sync/Earth";
import { IB_TONES } from "@/constants/innerBalance";

export const metadata: Metadata = {
  title: "Guidelines · Shwasa Dhyana Kriya",
  description: "Guidelines for participants of the Inner Balance programs at Sai Geetha Ashram.",
};

export default function GuidelinesPage() {
  return (
    <>
      <PageLoader stages={[]} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/inner-balance" />
      <main>
        <Guidelines />
      </main>
      <div className="bg-[#eef0ea]">
        <SyncFooter tone={IB_TONES.pearl} lead={false} light />
      </div>
    </>
  );
}
