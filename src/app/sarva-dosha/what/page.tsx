import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { WhatPage } from "@/components/sections/sarva/Parts";

export const metadata: Metadata = {
  title: "What? · Sarva Dosha Nivarana Maha Yajna",
  description: "What is the Sarva Dosha Nivarana Maha Yajna: the en-masse coconut breaking ritual at Sai Geetha Ashram, and where it began.",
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
        <WhatPage />
      </main>
      <PlainContact background="#24110a" current="/sarva-dosha" />
    </>
  );
}
