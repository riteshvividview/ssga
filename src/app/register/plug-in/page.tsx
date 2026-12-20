import type { Metadata } from "next";
import { RegisterPage } from "@/components/forms/RegisterPage";
import { PlainPage } from "@/components/layout/PlainPage";
import { PLUG_IN_FORM } from "@/constants/forms";

export const metadata: Metadata = {
  title: `${PLUG_IN_FORM.title} Registration`,
  description: `Register for ${PLUG_IN_FORM.title} at Sai Geetha Ashram.`,
};

const LOOK = { bg: "#f1ead9", ink: "#3a2415", accent: "#8a6a1c", image: "/images/nature/hand-on-bark.jpg", alt: "A hand resting on the bark of an old banyan", at: "40% 50%" };

export default function Page() {
  return (
    <PlainPage current="/sync-with-nature" foot="#120b07" still>
      <RegisterPage form={PLUG_IN_FORM} look={LOOK} when="Have a date with a tree" back={["Guidelines", "/plug-in/guidelines"]} />
    </PlainPage>
  );
}
