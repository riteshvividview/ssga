import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Privacy } from "@/components/sections/info/InfoPages";

export const metadata: Metadata = {
  title: "Privacy, Terms and Refunds",
  description: "The privacy policy, terms and refund policy of Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/privacy-policy" foot="#1c1916">
      <Privacy />
    </PlainPage>
  );
}
