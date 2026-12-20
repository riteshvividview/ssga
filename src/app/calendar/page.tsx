import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Calendar } from "@/components/sections/info/InfoPages";

export const metadata: Metadata = {
  title: "Event Calendar",
  description: "The weekly sevas and the festivals of the year at Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/calendar" foot="#2a1409">
      <Calendar />
    </PlainPage>
  );
}
