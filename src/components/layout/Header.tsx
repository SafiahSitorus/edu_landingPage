"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { images } from "@/assets";
import { useEffect, useState } from "react";

type Language = "id" | "en";

interface HeaderProps {
  lang: Language;
  setLang: (value: Language) => void;
  className?: string;
}

export function Header({ lang, setLang, className }: HeaderProps) {
  const [activeSection, setActiveSection] = useState<"loyalty" | "faq" | null>(null);

  // Smooth scroll function
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Optional: update active menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      const loyalty = document.getElementById("loyalty");
      const faq = document.getElementById("faq");
      const scrollPos = window.scrollY + 200; // offset for header height

      if (loyalty && faq) {
        if (scrollPos >= faq.offsetTop) {
          setActiveSection("faq");
        } else if (scrollPos >= loyalty.offsetTop) {
          setActiveSection("loyalty");
        } else {
          setActiveSection(null);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 bg-white/30 backdrop-blur-lg",
        className
      )}
    >
      <div className="w-full flex items-center justify-between px-4 md:px-10 py-4">

        {/* --- LOGO (KIRI) --- */}
        <Image
          src={images.heroEdusav}
          alt="Edusav Logo"
          width={150}
          height={150}
          className="rounded-md"
        />

        {/* --- MENU + LANGUAGE (KANAN) --- */}
        <div className="flex items-center gap-6">

          {/* Menu */}
          <span
            onClick={() => scrollToSection("loyalty")}
            className={`text-gray-700 font-medium cursor-pointer hover:text-primary transition ${
              activeSection === "loyalty" ? "text-primary font-semibold" : ""
            }`}
          >
            {lang === "id" ? "Layanan" : "Services"}
          </span>

          <span
            onClick={() => scrollToSection("faq")}
            className={`text-gray-700 font-medium cursor-pointer hover:text-primary transition ${
              activeSection === "faq" ? "text-primary font-semibold" : ""
            }`}
          >
            FAQ
          </span>

          {/* Language Switch */}
          <div className="flex items-center gap-2 border border-gray-300 rounded-full px-3 py-1.5 bg-white/60 backdrop-blur-md shadow-sm">
            <button
              onClick={() => setLang("id")}
              className={`flex cursor-pointer items-center gap-1 text-sm font-medium transition ${
                lang === "id" ? "text-primary font-semibold" : "text-gray-700 hover:text-primary"
              }`}
            >
              <Image className="cursor-pointer" src={images.IDflag} alt="ID" width={15} height={15} />
              ID
            </button>

            <span className="text-gray-400">|</span>

            <button
              onClick={() => setLang("en")}
              className={`flex cursor-pointer items-center gap-1 text-sm font-medium transition ${
                lang === "en" ? "text-primary font-semibold" : "text-gray-700 hover:text-primary"
              }`}
            >
              <Image className="cursor-pointer" src={images.ENflag} alt="EN" width={15} height={15} />
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
