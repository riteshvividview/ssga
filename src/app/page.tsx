import { preload } from "react-dom";
import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
import { TextMotion } from "@/components/layout/TextMotion";
import { PageLoader } from "@/components/layout/PageLoader";
import { Nav } from "@/components/navigation/Nav";
import { HeroSection } from "@/components/sections/HeroSection";
import { AshramSection } from "@/components/sections/AshramSection";
import { NatureSection } from "@/components/sections/NatureSection";
import { BalanceSection } from "@/components/sections/BalanceSection";
import { PlacesSection } from "@/components/sections/PlacesSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { UtsavaSection } from "@/components/sections/UtsavaSection";
import { VisitSection } from "@/components/sections/VisitSection";

/**
 * Eight chapters, one continuous scroll. 3D only where it earns its place
 * (hall, breath, fire, bloom); the rest is editorial, image-led, with deep parallax.
 */
/** Every model the 3D stages use: fetched from the first byte of HTML, in parallel with the JS. */
const PRELOAD = [
  "/models/architecture/yoga-barn.glb",
  "/models/people/meditating-man.glb",
  "/models/people/meditating-woman-saree.glb",
  "/models/people/seated-meditation.glb",
  "/models/spiritual/diya.glb",
  "/models/meditation/meditating-figure.glb",
  "/models/meditation/sahasrara.glb",
  "/models/spiritual/lotus-bloom.glb",
  "/models/spiritual/lotus-leaf.glb",
  "/draco/draco_decoder.wasm",
  "/draco/draco_wasm_wrapper.js",
];

export default function Home() {
  PRELOAD.forEach((href) => preload(href, { as: "fetch", crossOrigin: "anonymous" }));
  return (
    <>
      <PageLoader />
      <TextMotion />
      <BackgroundFlow />
      <Nav />
      <main>
        <HeroSection />
        <AshramSection />
        <NatureSection />
        <BalanceSection />
        <PlacesSection />
        <EventsSection />
        <UtsavaSection />
        <VisitSection />
      </main>
    </>
  );
}
