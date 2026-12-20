import type { Metadata } from "next";
import { PlainPage } from "@/components/layout/PlainPage";
import { RegisterHub } from "@/components/sections/info/InfoPages";

export const metadata: Metadata = {
  title: "Register",
  description: "Register for the yajnas, festivals and programmes of Sai Geetha Ashram.",
};

export default function Page() {
  return (
    <PlainPage current="/register" foot="#24110a" still>
      <RegisterHub />
    </PlainPage>
  );
}
