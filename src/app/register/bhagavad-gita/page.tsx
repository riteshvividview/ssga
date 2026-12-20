import type { Metadata } from "next";
import { RegisterPage } from "@/components/forms/RegisterPage";
import { PlainPage } from "@/components/layout/PlainPage";
import { BHAGAVAD_GITA } from "@/constants/forms";

export const metadata: Metadata = {
  title: `${BHAGAVAD_GITA.title} Registration`,
  description: `Register for ${BHAGAVAD_GITA.title} at Sai Geetha Ashram.`,
};

const LOOK = { bg: "#eceaf6", ink: "#2a2258", accent: "#b07a1e", image: "/images/our-master/under-the-banyan.jpg", alt: "Under the banyan", at: "50% 40%" };

export default function Page() {
  return (
    <PlainPage current="/register" foot="#1a1438" still>
      <RegisterPage form={BHAGAVAD_GITA} look={LOOK} back={["Register", "/register"]} />
    </PlainPage>
  );
}
