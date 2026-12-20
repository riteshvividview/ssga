import type { Metadata } from "next";
import { RegisterPage } from "@/components/forms/RegisterPage";
import { PlainPage } from "@/components/layout/PlainPage";
import { SAPTAH_HOMAM } from "@/constants/forms";

export const metadata: Metadata = {
  title: `${SAPTAH_HOMAM.title} Registration`,
  description: `Register for ${SAPTAH_HOMAM.title} at Sai Geetha Ashram.`,
};

const LOOK = { bg: "#fbeadb", ink: "#5d180c", accent: "#c8551b", image: "/images/ashram/places/drishti-kund-havan.jpg", alt: "A havan fire fed with wood", at: "50% 45%" };

export default function Page() {
  return (
    <PlainPage current="/utsava" foot="#2b0c06" still>
      <RegisterPage form={SAPTAH_HOMAM} look={LOOK} when="21 to 27 December 2026" choose="Choose your homas" intro={<p>Seven days of sacred homas before the Sarva Dosha Nivarana Maha Yajna. Choose the days you wish to take part in.</p>} back={["Sarva Dosha", "/sarva-dosha"]} />
    </PlainPage>
  );
}
