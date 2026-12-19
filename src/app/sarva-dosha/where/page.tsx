import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { WherePage } from "@/components/sections/sarva/Parts";

export const metadata: Metadata = {
  title: "Where? · Sarva Dosha Nivarana Maha Yajna",
  description: "Where the Sarva Dosha Nivarana Maha Yajna is held: under the divine trees of Sai Geetha Ashram.",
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
        <WherePage />
      </main>
      <PlainContact background="#24110a" current="/sarva-dosha" />
    </>
  );
}
