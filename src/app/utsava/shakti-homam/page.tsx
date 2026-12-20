import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { ShaktiHomam } from "@/components/sections/utsava/EventPages";

export const metadata: Metadata = {
  title: "Shakti Homam",
  description: "Nava Shakti Homas, Sri Chakra Kumkuma Archana and Kushmanda Seva at Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/utsava" foot="#3d0810">
      <ShaktiHomam />
    </PlainPage>
  );
}
