import Hero from "@/components/sections/Hero";
import AtmosphereSection from "@/components/sections/AtmosphereSection";
import CinematicReveal from "@/components/sections/CinematicReveal";
import ProductStatement from "@/components/sections/ProductStatement";

export default function Home() {
  return (
    <main>
      <Hero />
      <AtmosphereSection />
      <CinematicReveal />
      <ProductStatement />
    </main>
  );
}