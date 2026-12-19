import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { Utsava } from "@/components/sections/sarva/Utsava";

export const metadata: Metadata = {
  title: "Utsava",
  description: "The celebration of life at Sai Geetha Ashram: Chetna, Hara Ratri, Guru Pournima, Nava-Utsav, Kartika Vana Mahotsavam and the Sarva Dosha Maha Yajna.",
};

const NO_STAGES: readonly string[] = [];

export default function Page() {
  return (
    <>
      <PageLoader stages={NO_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/utsava" />
      <main>
        <Utsava />
      </main>
      <PlainContact background="#24110a" current="/utsava" />
    </>
  );
}
