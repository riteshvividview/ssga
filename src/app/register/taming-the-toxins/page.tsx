import type { Metadata } from "next";
import { RegisterPage } from "@/components/forms/RegisterPage";
import { PlainPage } from "@/components/layout/PlainPage";
import { TAMING_FORM } from "@/constants/forms";

export const metadata: Metadata = {
  title: `${TAMING_FORM.title} Registration`,
  description: `Register for ${TAMING_FORM.title} at Sai Geetha Ashram.`,
};

const LOOK = { bg: "#f6f0d2", ink: "#2c3310", accent: "#8d6100", image: "/images/health-wellness/toxins-turmeric.webp", alt: "Turmeric", at: "50% 50%" };

export default function Page() {
  return (
    <PlainPage current="/health-and-wellness" foot="#1e230b" still>
      <RegisterPage form={TAMING_FORM} look={LOOK} intro={<p>Please answer carefully: your answers help the team to see whether the programme is right for you. Open each part that applies to you.</p>} back={["Guidelines", "/health-and-wellness/taming-the-toxins/guidelines"]} />
    </PlainPage>
  );
}
