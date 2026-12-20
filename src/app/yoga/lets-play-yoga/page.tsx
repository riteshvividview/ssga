import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { LetsPlayYoga } from "@/components/sections/yoga/Yoga";

export const metadata: Metadata = {
  title: "Lets Play Yoga",
  description: "Play, move, meditate: a 7 days yoga camp for children of 10 to 18 years at Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/yoga" foot="#121d2d">
      <LetsPlayYoga />
    </PlainPage>
  );
}
