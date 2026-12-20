import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { DetoxGuidelines } from "@/components/sections/info/Guidelines";

export const metadata: Metadata = {
  title: "New Life Guidelines",
  description: "What to know before joining New Life at Sai Geetha Ashram: who may join, check-in, what to carry and refunds.",
};

export default function Page() {
  return (
    <PlainPage current="/health-and-wellness" foot="#2a190b">
      <DetoxGuidelines id="new-life" />
    </PlainPage>
  );
}
