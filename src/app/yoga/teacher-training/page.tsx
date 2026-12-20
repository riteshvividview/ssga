import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { TeacherTraining } from "@/components/sections/yoga/Yoga";

export const metadata: Metadata = {
  title: "Yoga Teachers Training",
  description: "A traditional 4 week residential yoga teachers training program at Sai Geetha Ashram, near Hyderabad.",
};

export default function Page() {
  return (
    <PlainPage current="/yoga" foot="#0d1711">
      <TeacherTraining />
    </PlainPage>
  );
}
