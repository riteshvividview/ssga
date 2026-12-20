import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Dhwani } from "@/components/sections/utsava/EventPages";

export const metadata: Metadata = {
  title: "Dhwani",
  description: "A spiritual adventure for children on Basant Panchami at Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/utsava" foot="#2b1006">
      <Dhwani />
    </PlainPage>
  );
}
