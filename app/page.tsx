import Hero from "@/components/sections/Hero";
import MaterialsSection from "@/components/sections/MaterialsSection";
import LightSection from "@/components/sections/LightSection";
import MovementSection from "@/components/sections/MovementSection";
import ArchitectureSection from "@/components/sections/ArchitectureSection";
import WatchSection from "@/components/sections/WatchSection";
import ContinueSection from "@/components/sections/ContinueSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <MaterialsSection />
      <LightSection />
      <MovementSection />
      <ArchitectureSection />
      <WatchSection />
      <ContinueSection />
    </main>
  );
}