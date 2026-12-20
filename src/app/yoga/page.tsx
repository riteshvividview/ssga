import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { YogaHub } from "@/components/sections/yoga/Yoga";

export const metadata: Metadata = {
  title: "Yoga",
  description: "Yoga at Sai Geetha Ashram: the 200 hours teacher training, the children’s camp and the yoga vacation.",
};

export default function Page() {
  return (
    <PlainPage current="/yoga" foot="#2c150b">
      <YogaHub />
    </PlainPage>
  );
}
