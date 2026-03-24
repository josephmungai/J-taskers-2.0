import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import LevelUpSection from "@/components/LevelUpSection";
import FlexibleScheduleSection from "@/components/FlexibleScheduleSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <HowItWorksSection />
      <LevelUpSection />
      <FlexibleScheduleSection />
      <FooterSection />
    </div>
  );
};

export default Index;
