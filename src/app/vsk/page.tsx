import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { Balance, DawnHero, Evident, Origin, Practice, Ritual, Science, VskFilm } from "@/components/sections/vsk/VskSections";

export const metadata: Metadata = {
  title: "Vriksha Shwasa Kriya",
  description: "Vriksha Shwasa Kriya (VSK), introduced by H.H. Sadguru Sri Sri Sri Sai Kumarji in 1967: Touch the Tree, Feel the Sun, Inhale, Exhale.",
};

const NO_STAGES: readonly string[] = [];

export default function Page() {
  return (
    <>
      <PageLoader stages={NO_STAGES} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/sync-with-nature" />
      <main>
        <DawnHero />
        <Ritual />
        <VskFilm />
        <Origin />
        <Science />
        <Evident />
        <Balance />
        <Practice />
      </main>
      <PlainContact background="#2b2147" current="/sync-with-nature" />
    </>
  );
}
