import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { NewLifeHero, NewLifeJoin, NewLifeJourney, NewLifeMore, NewLifeRoot, NewLifeSea } from "@/components/sections/health/ProgramPages";

export const metadata: Metadata = { title: "New Life · The Curing Tree", description: "New Life: a 3 day stay at The Curing Tree, Sai Geetha Ashram's wellness centre." };

export default function NewLife() {
  return (
    <>
      <PageLoader stages={[]} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/health-and-wellness" />
      <main>
        <NewLifeHero />
        <NewLifeRoot />
        <NewLifeJourney />
        <NewLifeSea />
        <NewLifeMore />
        <NewLifeJoin />
      </main>
      <PlainContact background="#1d3a2a" current="/health-and-wellness" />
      <div className="bg-[#1d3a2a]"> 
      </div>
    </>
  );
}
