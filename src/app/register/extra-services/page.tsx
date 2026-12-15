import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { SyncFooter } from "@/components/sections/sync/Earth";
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
      <div className="bg-[#f4f1e4]">
        <SyncFooter tone="#f4f1e4" lead={false} light />
      </div>
    </>
  );
}
