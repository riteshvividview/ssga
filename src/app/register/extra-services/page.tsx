import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { ExtraRegister } from "@/components/sections/health/ProgramPages";

export const metadata: Metadata = { title: "Extra Services Registration", description: "Register for Extra Services at The Curing Tree." };

export default function RegisterExtraServices() {
  return (
    <>
      <PageLoader stages={[]} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/health-and-wellness" />
      <main>
        <ExtraRegister />
      </main>
      <PlainContact background="#1d3a2a" current="/health-and-wellness" />
    </>
  );
}
