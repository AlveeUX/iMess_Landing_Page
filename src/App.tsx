import { BuiltForMesses } from "@/components/sections/BuiltForMesses";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Nav } from "@/components/sections/Nav";
import { Problem } from "@/components/sections/Problem";

export function App() {
  return (
    <div className="w-full overflow-x-hidden bg-background">
      <Nav />
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <BuiltForMesses />
      <Faq />
      <FinalCta />
      <Footer />
    </div>
  );
}

export default App;
