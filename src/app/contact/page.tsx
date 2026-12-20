import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { Contact } from "@/components/sections/info/InfoPages";

export const metadata: Metadata = {
  title: "Contact",
  description: "Address, phone numbers and email of Sai Geetha Ashram, Medchal, near Hyderabad.",
};

export default function Page() {
  return (
    <PlainPage current="/contact" foot="#0f2218">
      <Contact />
    </PlainPage>
  );
}
