import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Chetna } from "@/components/sections/utsava/EventPages";

export const metadata: Metadata = {
  title: "Chetna",
  description: "A culinary quest to nourish the mind, body and soul: cooking the first crop of the year at Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/utsava" foot="#0d241a">
      <Chetna />
    </PlainPage>
  );
}
