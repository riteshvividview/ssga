import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { HowPage } from "@/components/sections/sarva/Parts";

export const metadata: Metadata = {
  title: "How? · Sarva Dosha Nivarana Maha Yajna",
  description: "How the Sarva Dosha Nivarana Maha Yajna works: the science and spirit of Yajna, in six spheres.",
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
        <HowPage />
      </main>
      <PlainContact background="#24110a" current="/sarva-dosha" />
    </>
  );
}
