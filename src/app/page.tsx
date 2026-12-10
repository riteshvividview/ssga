import { BackgroundFlow } from "@/components/layout/BackgroundFlow";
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
export default function Home() {
  return (
    <>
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
