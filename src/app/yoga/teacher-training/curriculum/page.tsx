import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Curriculum } from "@/components/sections/yoga/Yoga";

export const metadata: Metadata = {
  title: "Yoga Curriculum",
  description: "Hatha yoga, meditation and VSK, teaching practice, chanting, yoga food, Vedanta, yoga nidra, seva and krida yoga.",
};

export default function Page() {
  return (
    <PlainPage current="/yoga" foot="#131c1c">
      <Curriculum />
    </PlainPage>
  );
}
