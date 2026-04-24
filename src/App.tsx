import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ProblemSection } from '@/components/ProblemSection';
import { FeatureHighlight } from '@/components/FeatureHighlight';
import { FeaturesGrid } from '@/components/FeaturesGrid';
import { HowItWorks } from '@/components/HowItWorks';
import { PricingSection } from '@/components/PricingSection';
import { MobileAppSection } from '@/components/MobileAppSection';
import { Footer } from '@/components/Footer';

export function App() {
  return (
    <div className="w-full overflow-x-hidden bg-background">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <FeatureHighlight />
      <FeaturesGrid />
      <HowItWorks />
      <PricingSection />
      <MobileAppSection />
      <Footer />
    </div>
  );
}

export default App;
