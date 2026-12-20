import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { HaraRatri } from "@/components/sections/utsava/EventPages";

export const metadata: Metadata = {
  title: "Hara Ratri",
  description: "The night of Shiva at Sai Geetha Ashram: Rudrabhishekam under the sacred Rudraksha trees.",
};

export default function Page() {
  return (
    <PlainPage current="/utsava" foot="#060b1e">
      <HaraRatri />
    </PlainPage>
  );
}
