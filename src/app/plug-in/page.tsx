import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { PlugDay, PlugOpening, PlugParts } from "@/components/sections/sync/PlugIn";

export const metadata: Metadata = {
  title: "Plug-in",
  description: "Plug-in, tree bathing at Sai Geetha Ashram: mindful walks and deep breathing under the green canopy. Have a date with a tree.",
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
        <PlugOpening />
        <PlugParts />
        <PlugDay />
      </main>
      <PlainContact background="#120d09" current="/sync-with-nature" />
    </>
  );
}
