import HeroSection from "@/components/pages/HeroSection";
import ContentSection from "@/components/pages/ContentSection";
import LoyaltySection from "@/components/pages/LoyaltySection";
import LotterySection from "@/components/pages/LotterySection";
import FAQSection from "@/components/pages/FAQSection";
import WaitlistSection from "@/components/pages/WaitlistSection";
import Footer from "@/components/pages/Footer";

export default function Home() {
  return (
    <main className=" text-gray-800">
      {/* Wrapper dengan padding horizontal dan max-width */}
      <div className="max-w-1xl mx-auto px-4 sm:px-6 lg:px-8 ">
        
        <HeroSection />
        <ContentSection />
        <LoyaltySection />
        <LotterySection />
        <FAQSection />

      </div>
        <WaitlistSection/>
        <Footer />

    </main>
  );
}
