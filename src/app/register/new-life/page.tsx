import type { Metadata } from "next";
import { RegisterPage } from "@/components/forms/RegisterPage";
import { PlainPage } from "@/components/layout/PlainPage";
import { NEW_LIFE_FORM } from "@/constants/forms";

export const metadata: Metadata = {
  title: `${NEW_LIFE_FORM.title} Registration`,
  description: `Register for ${NEW_LIFE_FORM.title} at Sai Geetha Ashram.`,
};

const LOOK = { bg: "#fff3dc", ink: "#3d2410", accent: "#b4561b", image: "/images/health-wellness/new-life-dawn.webp", alt: "A new day beginning", at: "50% 50%" };

export default function Page() {
  return (
    <PlainPage current="/health-and-wellness" foot="#2a190b" still>
      <RegisterPage form={NEW_LIFE_FORM} look={LOOK} intro={<p>Please answer carefully: your answers help the team to see whether the programme is right for you. Open each part that applies to you.</p>} back={["Guidelines", "/health-and-wellness/new-life/guidelines"]} />
    </PlainPage>
  );
}
