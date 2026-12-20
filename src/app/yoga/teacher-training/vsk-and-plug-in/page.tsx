import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Attraction } from "@/components/sections/yoga/Yoga";

export const metadata: Metadata = {
  title: "VSK and Plug-in for Yoga Teachers",
  description: "Vriksha Shwasa Kriya and the tree bathing program, part of the yoga teachers training at Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/yoga" foot="#0b130e">
      <Attraction />
    </PlainPage>
  );
}
