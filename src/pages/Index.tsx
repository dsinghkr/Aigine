import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTA from "@/components/CTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Capabilities />
      <WhyChooseUs />
      <CTA />
    </div>
  );
};

export default Index;
