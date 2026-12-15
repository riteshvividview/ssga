import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { Nav } from "@/components/navigation/Nav";
import { RegisterForm } from "@/components/sections/inner/SubPages";
import { SyncFooter } from "@/components/sections/sync/Earth";
import { IB_TONES } from "@/constants/innerBalance";

export const metadata: Metadata = {
  title: "Shwasa Dhyana Kriya Registration",
  description: "Register for Shwasa Dhyana Kriya at Sai Geetha Ashram.",
};

export default function RegisterShwasaDhyanaKriya() {
  return (
    <>
      <PageLoader stages={[]} />
      <BackgroundFlow />
      <Nav current="/inner-balance" />
      <main>
        <RegisterForm />
      </main>
      <div className="bg-[#eef0ea]">
        <SyncFooter tone={IB_TONES.pearl} lead={false} light />
      </div>
    </>
  );
}
