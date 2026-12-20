import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Certification } from "@/components/sections/yoga/Yoga";

export const metadata: Metadata = {
  title: "Get Certified in Yoga",
  description: "The 200 hours yoga teachers training at Sai Geetha Ashram: eligibility, benefits, daily schedule and guidelines.",
};

export default function Page() {
  return (
    <PlainPage current="/yoga" foot="#1b1520">
      <Certification />
    </PlainPage>
  );
}
