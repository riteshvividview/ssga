import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { TamingAma, TamingElements, TamingHero, TamingJoin, TamingMore, TamingOrgans, TamingPanchakarma, TamingVerses } from "@/components/sections/health/ProgramPages";

export const metadata: Metadata = { title: "Taming the Toxins · The Curing Tree", description: "Taming the Toxins: a 7 day deep cleansing program through the principles of Ayurveda, Panchakarma and Panchabhuta." };

export default function TamingTheToxins() {
  return (
    <>
      <PageLoader stages={[]} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/health-and-wellness" />
      <main>
        <TamingHero />
        <TamingVerses />
        <TamingAma />
        <TamingOrgans />
        <TamingPanchakarma />
        <TamingElements />
        <TamingMore />
        <TamingJoin />
      </main>
      <PlainContact background="#1d3a2a" current="/health-and-wellness" />
      <div className="bg-[#1d3a2a]"> 
      </div>
    </>
  );
}
