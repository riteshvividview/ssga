import type { Metadata } from "next";
import { RegisterPage } from "@/components/forms/RegisterPage";
import { PlainPage } from "@/components/layout/PlainPage";
import { PH_FORM } from "@/constants/forms";

export const metadata: Metadata = {
  title: `${PH_FORM.title} Registration`,
  description: `Register for ${PH_FORM.title} at Sai Geetha Ashram.`,
};

const LOOK = { bg: "#e4f1ee", ink: "#0f3136", accent: "#1c7a78", image: "/images/health-wellness/ph-lemon.webp", alt: "Lemon", at: "50% 50%" };

export default function Page() {
  return (
    <PlainPage current="/health-and-wellness" foot="#0a2226" still>
      <RegisterPage form={PH_FORM} look={LOOK} intro={<p>Please answer carefully: your answers help the team to see whether the programme is right for you. Open each part that applies to you.</p>} back={["Guidelines", "/health-and-wellness/ph-balance/guidelines"]} />
    </PlainPage>
  );
}
