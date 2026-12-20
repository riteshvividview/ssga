import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { YogaVacation } from "@/components/sections/yoga/Yoga";

export const metadata: Metadata = {
  title: "Yoga Vacation",
  description: "Recharge and rejuvenate with a 7 days yoga camp at Sai Geetha Ashram, for adults.",
};

export default function Page() {
  return (
    <PlainPage current="/yoga" foot="#0a2228">
      <YogaVacation />
    </PlainPage>
  );
}
