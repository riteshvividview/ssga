import type { Metadata } from "next";
import { RegisterPage } from "@/components/forms/RegisterPage";
import { PlainPage } from "@/components/layout/PlainPage";
import { NAVA_UTSAV } from "@/constants/forms";

export const metadata: Metadata = {
  title: `${NAVA_UTSAV.title} Registration`,
  description: `Register for ${NAVA_UTSAV.title} at Sai Geetha Ashram.`,
};

const LOOK = { bg: "#fdeadf", ink: "#6d0f1e", accent: "#c8202f", image: "/images/events/navaratri.jpg", alt: "Red hibiscus, kumkuma and lamps", at: "50% 50%" };

export default function Page() {
  return (
    <PlainPage current="/utsava" foot="#3d0810" still>
      <RegisterPage form={NAVA_UTSAV} look={LOOK} when="Nava-Utsav, the nine days of Navarathri" choose="Choose your homas" notice="The dates of the next one are not announced yet, so nothing is charged now. Send your interest and the Ashram will contact you." back={["Shakti Homam", "/utsava/shakti-homam"]} />
    </PlainPage>
  );
}
