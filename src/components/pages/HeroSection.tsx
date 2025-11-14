import Image from "next/image";
import { Button } from "@/components/ui";
import { images } from "@/assets";
import { Header } from "@/components/layout/Header"; // 👈 import Header ShadCN

export default function HeroSection() {
  return (
    <>
      <Header /> {/* ✅ Header muncul di atas */}
      
      <section className="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-24 overflow-hidden">
        {/* SVG Background */}
        <div className="absolute -top-10 -left-1 w-[1000px] h-[715px] -z-10">
          <Image
            src={images.logoEdusav}
            alt="Hero Shape Background"
            width={1000}
            height={715}
            className="opacity-100"
            priority
          />
        </div>

        {/* Kiri */}
        <div className="md:w-1/2 space-y-6 text-center md:text-left z-10">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-800">
            Platform interaktif untuk <br />
            belajar, bertransaksi, dan meraih{" "}
            <span className="text-primary">hadiah</span>
          </h1>
          <p className="text-gray-600 text-lg">
            Setiap aktivitas kamu membawa lebih banyak manfaat.
          </p>
          <Button className="bg-gradient-to-r from-[#00A79D] to-[#069B6C] text-white px-6 py-3 rounded-lg w-fit mx-auto lg:mx-0 hover:from-[#09719b] hover:to-[#00A79D]">
            Pelajari lebih lanjut
          </Button>
        </div>

        {/* Kanan */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center z-10">
          <Image
            src={images.peopleEdusav}
            alt="Hero Image"
            width={500}
            height={400}
          />
        </div>
      </section>
    </>
  );
}
