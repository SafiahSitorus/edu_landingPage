import Image from "next/image";
import { Button } from "@/components/ui";
import { images } from "@/assets";
import { Header } from "@/components/layout/Header";
import { HEROSECTION } from "@/utils/textContent";

type Language = "id" | "en";
interface HeroSectionProps {
  lang: Language;
  setLang: (value: Language) => void;
}

export default function HeroSection({ lang, setLang }: HeroSectionProps) {
  const Datalang = HEROSECTION[lang]
  return (
    <>
      <Header 
      lang={lang}
      setLang={setLang}
      />

      <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20 md:py-28 overflow-hidden">

        {/* BACKGROUND */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 md:-translate-x-0 md:left-0 
                        w-[700px] sm:w-[850px] md:w-[1000px] h-auto -z-10 opacity-100">
          <Image
            src={images.logoEdusav}
            alt="Hero Background"
            width={1000}
            height={715}
            className="w-full h-auto object-contain"
            priority
          />
        </div>

        {/* LEFT CONTENT */}
        <div className="md:w-1/2 space-y-5 text-center md:text-left z-10 max-w-xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-gray-800">
              {Datalang.heroTitle} <br />
              {Datalang.heroTitle1}{" "}
            <span className="text-primary">{Datalang.heroTitleHighlight}</span>
          </h1>

          <p className="text-gray-600 text-base sm:text-lg">
             {Datalang.heroSubtitle}
          </p>

          <Button className="bg-gradient-to-r from-[#00A79D] to-[#069B6C] text-white px-6 py-3 rounded-lg w-fit mx-auto md:mx-0 hover:from-[#09719b] hover:to-[#00A79D]">
            {Datalang.learnMore}
          </Button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-end z-10">
          <Image
            src={images.peopleEdusav}
            alt="Hero Image"
            width={480}
            height={420}
            className="w-[80%] sm:w-[60%] md:w-[480px] h-auto object-contain"
          />
        </div>

      </section>
    </>
  );
}
