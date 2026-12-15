import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { TextMotion } from "@/components/layout/TextMotion";
import { Nav } from "@/components/navigation/Nav";
import { SyncFooter } from "@/components/sections/sync/Earth";
import { ExtraReso, ExtraServices } from "@/components/sections/health/ProgramPages";

export const metadata: Metadata = { title: "Extra Services · The Curing Tree", description: "Spa, Ayurvedic and healing therapies at The Curing Tree, with prices." };

export default function ExtraServicesPage() {
  return (
    <>
      <PageLoader stages={[]} />
      <TextMotion />
      <BackgroundFlow />
      <Nav current="/health-and-wellness" />
      <main>
        <ExtraServices />
        <ExtraReso />
      </main>
      <div className="bg-[#e6ecd9]">
        <SyncFooter tone="#e6ecd9" lead={false} light />
      </div>
    </>
  );
}
