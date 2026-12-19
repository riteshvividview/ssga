import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { Guidelines } from "@/components/sections/inner/SubPages";
import { PlainContact } from "@/components/sections/PlainContact";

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
      <PlainContact background="#0f2b33" current="/inner-balance" />
    </>
  );
}
