import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { RangPanchami } from "@/components/sections/utsava/EventPages";

export const metadata: Metadata = {
  title: "Rang Panchami",
  description: "A night of togetherness around the Holika pyre at Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/utsava" foot="#0c0a12" still>
      <RangPanchami />
    </PlainPage>
  );
}
