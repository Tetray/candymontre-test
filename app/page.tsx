import Hero from "@/components/Hero";
import AtmosphereSection from "@/components/AtmosphereSection";
import CinematicReveal from "@/components/CinematicReveal";
import ProductStatement from "@/components/ProductStatement";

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