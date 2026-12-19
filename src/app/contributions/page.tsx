import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { Contributions } from "@/components/sections/contributions/Contributions";
import { CT_TONES } from "@/constants/contributions";

export const metadata: Metadata = {
  title: "Contributions",
  description: "Contribute to Annadana Seva, Ayur Yogic treatments, Gau Seva, the Dhuni and wellness sponsorship at Sai Geetha Ashram. Eligible for exemption under 80G.",
};

const NO_STAGES: readonly string[] = [];

export default function ContributionsPage() {
  return (
    <>
      <PageLoader stages={NO_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/contributions" />
      <main>
        <Contributions />
      </main>
      <PlainContact background={CT_TONES.earth} current="/contributions" />
    </>
  );
}
