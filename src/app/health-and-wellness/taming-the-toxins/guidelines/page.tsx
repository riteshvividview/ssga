import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { DetoxGuidelines } from "@/components/sections/info/Guidelines";

export const metadata: Metadata = {
  title: "Taming the Toxins Guidelines",
  description: "What to know before joining Taming the Toxins at Sai Geetha Ashram: who may join, check-in, what to carry and refunds.",
};

export default function Page() {
  return (
    <PlainPage current="/health-and-wellness" foot="#1e230b">
      <DetoxGuidelines id="taming-the-toxins" />
    </PlainPage>
  );
}
