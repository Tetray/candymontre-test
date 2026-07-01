import Hero from "@/components/sections/Hero";
import MaterialsSection from "@/components/sections/MaterialsSection";
import LightSection from "@/components/sections/LightSection";
import ArchitectureSection from "@/components/sections/ArchitectureSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <MaterialsSection />
      <LightSection />
      <ArchitectureSection />
    </main>
  );
}