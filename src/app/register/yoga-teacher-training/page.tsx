import type { Metadata } from "next";
import { RegisterPage } from "@/components/forms/RegisterPage";
import { PlainPage } from "@/components/layout/PlainPage";
import { YOGA_FORM } from "@/constants/forms";

export const metadata: Metadata = {
  title: `${YOGA_FORM.title} Registration`,
  description: `Register for ${YOGA_FORM.title} at Sai Geetha Ashram.`,
};

const LOOK = { bg: "#e6edda", ink: "#1d3a26", accent: "#8a5a12", image: "/images/yoga/grove-practice-4.webp", alt: "Practice in white under the trees", at: "50% 50%" };

export default function Page() {
  return (
    <PlainPage current="/yoga" foot="#0d1711" still>
      <RegisterPage form={YOGA_FORM} look={LOOK} when="200 hours, 4 week residential" intro={<p>This is a pre-registration. The next course dates will be announced by the Ashram.</p>} back={["Teachers Training", "/yoga/teacher-training"]} />
    </PlainPage>
  );
}
