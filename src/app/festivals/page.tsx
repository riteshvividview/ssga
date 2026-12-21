import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Tarangini } from "@/components/sections/utsava/FestivalPages";

export const metadata: Metadata = {
  title: "Utsava Tarangini",
  description: "A year-long journey of sacred celebrations at Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/festivals" foot="#1a110c">
      <Tarangini />
    </PlainPage>
  );
}
