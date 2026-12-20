import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { VskGuidelines } from "@/components/sections/info/Guidelines";

export const metadata: Metadata = {
  title: "Vriksha Shwasa Kriya Guidelines",
  description: "What to know before joining Vriksha Shwasa Kriya at Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/sync-with-nature" foot="#14230f">
      <VskGuidelines />
    </PlainPage>
  );
}
