"use client";
import { useState } from "react";
import HeroSection from "@/components/pages/HeroSection";
import ContentSection from "@/components/pages/ContentSection";
import LoyaltySection from "@/components/pages/LoyaltySection";
import LotterySection from "@/components/pages/RewardSection";
import FAQSection from "@/components/pages/FAQSection";
import WaitlistSection from "@/components/pages/WaitlistSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const [lang, setLang] = useState<"id" | "en">("id");

  return (
    <main className="text-gray-800">
      <div className="max-w-1xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection 
          lang={lang}
          setLang={setLang}
        />

        <ContentSection lang={lang} />
        <div id="loyalty">
          <LoyaltySection lang={lang} />
        </div>

        <LotterySection lang={lang} />

        <div id="faq">
          <FAQSection lang={lang} />
        </div>

      </div>

      <WaitlistSection lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
