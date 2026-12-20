import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { TreeGuidelines } from "@/components/sections/info/Guidelines";

export const metadata: Metadata = {
  title: "Plug-in Guidelines",
  description: "What to know and carry for Plug-in, the tree bathing program of Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/sync-with-nature" foot="#120b07">
      <TreeGuidelines />
    </PlainPage>
  );
}
