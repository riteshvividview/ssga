import type { Metadata } from "next";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { PageLoader } from "@/components/layout/PageLoader";
import { Nav } from "@/components/navigation/Nav";
import { RegisterForm } from "@/components/sections/inner/SubPages";
import { PlainContact } from "@/components/sections/PlainContact";

export const metadata: Metadata = {
  title: "Shwasa Dhyana Kriya Registration",
  description: "Register for Shwasa Dhyana Kriya at Sai Geetha Ashram.",
};

export default function RegisterShwasaDhyanaKriya() {
  return (
    <>
      <PageLoader stages={[]} />
      <BackgroundFlow />
      <Nav current="/inner-balance" />
      <main>
        <RegisterForm />
      </main>
      <PlainContact background="#0f2b33" current="/inner-balance" />
    </>
  );
}
