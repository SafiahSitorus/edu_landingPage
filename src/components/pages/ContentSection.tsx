import { images } from "@/assets";
import Image from "next/image";

export default function ContentSection({ lang }: { lang: "id" | "en" }) {
  return (
    <section className="py-12 px-4 md:px-20 mx-auto max-w-full">
      <h2 className="text-2xl font-semibold mb-6 text-left">
        <span className="text-[#00A79D]">Beragam konten</span> yang bisa kamu nikmati
      </h2>

      <div className="
        grid grid-cols-12 gap-4
        auto-rows-[180px] 
        sm:auto-rows-[200px]
        md:auto-rows-[240px]
        lg:auto-rows-[300px]
      ">
        {/* A */}
        <div className="col-span-12 md:col-span-4 md:row-span-2 
                        flex items-center justify-center overflow-hidden rounded-xl">
          <Image src={images.conten1} alt="A" className="w-full h-full object-cover" />
        </div>

        {/* B */}
        <div className="col-span-6 md:col-span-5
                        flex items-center justify-center overflow-hidden rounded-xl">
          <Image src={images.conten5} alt="B" className="w-full h-full object-cover" />
        </div>

        {/* C */}
        <div className="col-span-6 md:col-span-3
                        flex items-center justify-center overflow-hidden rounded-xl">
          <Image src={images.conten4} alt="C" className="w-full h-full object-cover" />
        </div>

        {/* E */}
        <div className="col-span-6 md:col-span-4
                        flex items-center justify-center overflow-hidden rounded-xl">
          <Image src={images.conten2} alt="E" className="w-full h-full object-cover" />
        </div>

        {/* F */}
        <div className="col-span-6 md:col-span-3
                        flex items-center justify-center overflow-hidden rounded-xl">
          <Image src={images.conten3} alt="F" className="w-full h-full object-cover" />
        </div>

        {/* G */}
        <div className="col-span-6 md:col-span-1
                        flex items-center justify-center overflow-hidden rounded-xl">
          <Image src={images.conten6} alt="G" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
