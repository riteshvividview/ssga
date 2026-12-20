import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Gallery } from "@/components/sections/info/Gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of Sai Geetha Ashram: the grove, the sacred places, utsavas, seva and yoga.",
};

export default function Page() {
  return (
    <PlainPage current="/gallery" foot="#0c0a08">
      <Gallery />
    </PlainPage>
  );
}
