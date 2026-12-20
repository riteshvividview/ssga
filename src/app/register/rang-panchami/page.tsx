import type { Metadata } from "next";
import { RegisterPage } from "@/components/forms/RegisterPage";
import { PlainPage } from "@/components/layout/PlainPage";
import { RANG_PANCHAMI } from "@/constants/forms";

export const metadata: Metadata = {
  title: `${RANG_PANCHAMI.title} Registration`,
  description: `Register for ${RANG_PANCHAMI.title} at Sai Geetha Ashram.`,
};

const LOOK = { bg: "#f6e6dc", ink: "#2a1526", accent: "#d4581c", image: "/images/fire/night-fire.jpg", alt: "A bonfire under the full moon", at: "50% 75%" };

export default function Page() {
  return (
    <PlainPage current="/utsava" foot="#0c0a12" still>
      <RegisterPage form={RANG_PANCHAMI} look={LOOK} when="A night of togetherness" notice="The dates of the next one are not announced yet, so nothing is charged now. Send your interest and the Ashram will contact you." back={["Rang Panchami", "/utsava/rang-panchami"]} />
    </PlainPage>
  );
}
