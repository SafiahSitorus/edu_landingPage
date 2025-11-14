import { images } from "@/assets";
import Image from "next/image";



export default function ContentSection() {
  return (
    <section className="py-12 px-6 md:px-20 mx-auto">
      <h2 className="text-2xl font-semibold mb-6 text-left">
        <span className="text-[#00A79D]">Beragam konten</span> yang bisa kamu nikmati
      </h2>
      <div className="grid grid-cols-[auto_1fr_2fr_0.5fr] grid-rows-[250px_250px] gap-4">
        {/* Kotak besar kiri (A) */}
        <div className="row-span-2 flex items-center justify-center overflow-hidden rounded-xl">
          <Image src={images.conten1} alt="Konten A" priority className="w-full h-full object-cover" />
        </div>

        {/* Baris atas kanan (B, C) */}
        <div className="flex items-center justify-center overflow-hidden rounded-xl">
          <Image
            src={images.conten2}
            alt="Konten B"
            priority
            className="w-full h-full object-cover" />
        </div>
        <div className="col-span-2 flex items-center justify-center overflow-hidden rounded-xl">
          <Image src={images.conten3}
            alt="Konten C"
            priority
            className="w-full h-full object-cover" />
        </div>

        {/* Baris bawah kanan (E, F, G) */}
        <div className="flex items-center justify-center overflow-hidden rounded-xl">
          <Image
            src={images.conten4}
            alt="Konten E"
            priority
            className="w-full h-full object-cover" />
        </div>
        <div className="flex items-center justify-center overflow-hidden rounded-xl">
          <Image
            src={images.conten5}
            alt="Konten F"
            priority
            className="w-full h-full object-cover" />
        </div>
        <div className="flex items-center justify-center overflow-hidden rounded-xl">
          <Image
            src={images.conten5}
            alt="Konten G"
            priority
            className="w-full h-full object-cover" />
        </div>
      </div>
    </section>);
}