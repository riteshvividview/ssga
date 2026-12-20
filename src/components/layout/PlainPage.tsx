import type { ReactNode } from "react";
import { Nav } from "@/components/navigation/Nav";
import { PlainContact } from "@/components/sections/PlainContact";
import { BackgroundFlow } from "./BackgroundFlow";
import { PageLoader } from "./PageLoader";
import { TextMotion } from "./TextMotion";

/** The frame every plain page shares: loader, menu, text reveals and the foot of the page. */
export function PlainPage({ current, foot, still, children }: { current: string; /** Colour of the footer */ foot: string; /** No text reveals, for forms */ still?: boolean; children: ReactNode }) {
  return (
    <>
      <PageLoader stages={[]} />
      {!still && <TextMotion />}
      <BackgroundFlow />
      <Nav current={current} />
      <main>{children}</main>
      <PlainContact background={foot} current={current} />
    </>
  );
}
