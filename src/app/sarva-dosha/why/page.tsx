import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { WhyPage } from "@/components/sections/sarva/Parts";

export const metadata: Metadata = {
  title: "Why? · Sarva Dosha Nivarana Maha Yajna",
  description: "Why the Sarva Dosha Nivarana Maha Yajna is needed: restoring the balance of Prakriti and Prithvi.",
};

const NO_STAGES: readonly string[] = [];

export default function Page() {
  return (
    <>
      <PageLoader stages={NO_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/sarva-dosha" />
      <main>
        <WhyPage />
      </main>
      <PlainContact background="#24110a" current="/sarva-dosha" />
    </>
  );
}
