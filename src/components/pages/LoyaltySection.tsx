import React from "react";
import { images } from "@/assets";
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Tutorial video",
      feedback: "Belajar dan hiburan interaktif dalam satu pengalaman seru.",
      image: images.contentVideo
    },
    {
      name: "E-book",
      feedback: " Koleksi e-book yang mencakup novel hingga materi belajar untuk menemani berbagai kebutuhanmu.",
      image: images.contentEbook
    },
    {
      name: "E-voucher",
      feedback: " Beragam pilihan voucher yang tersedia untuk mendukung kebutuhan harianmu. ",
      image: images.contentEvoucher
    },
    {
      name: "Template digital",
      feedback: " Hemat waktu dengan template siap pakai untuk beragam kebutuhan.",
      image: images.contentTemplate
    },
  ];

  return (
    <section className="py-16 px-4 text-foreground md:px-20 mx-auto relative">
      {/* Background kiri */}
      <div className="absolute left-0 top-0 w-[500px] h-full z-0 opacity-100">
        <Image
          src={images.logoEdusav}
          alt="BG Left"
          fill
          className="object-contain"
        />
      </div>

      <h2 className="text-2xl font-semibold mb-6 text-left relative z-10">
        <span className="text-[#00A79D]">Pilihan unggulan</span> untuk kamu
      </h2>

      <div className="mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
        {testimonials.map((t) => (
          <div key={t.name}>
            <div>
              <Image
                src={t.image}
                alt="Konten E"
                priority
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-2 font-bold">{t.name}</p>
            <p className="mb-4">{t.feedback}</p>
          </div>
        ))}
      </div>

      <div className="py-20 flex flex-col md:flex-row items-start justify-between gap-10">

        {/* LEFT TEXT */}
        <div className="md:w-1/2 space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            <span className="text-[#00A79D]">Poin loyalitas</span><br />
            untuk setiap aktivitas
          </h2>

          <p className="text-gray-700 max-w-md">
            Dari belajar hingga berbelanja, setiap aktivitas memberimu poin
            yang bisa ditukar dengan kupon untuk mendapatkan kesempatan
            menang undian.
          </p>

          <button className="border border-[#00A79D] text-[#00A79D] px-5 py-2 rounded-lg hover:bg-[#00A79D] hover:text-white transition">
            Pelajari lebih lanjut
          </button>
        </div>
        <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <div className="relative w-full h-[330px] rounded-[32px] overflow-hidden">
            {/* Background image */}
            <Image
              src={images.cardLogin}
              alt="Konten G"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* CARD 2 */}
          <div className="relative w-full h-[330px] rounded-[32px] overflow-hidden">

            <Image
              src={images.cardYT}
              alt="Konten G"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* CARD 3 */}
          <div className="relative w-full h-[330px] rounded-[32px] overflow-hidden">
            <Image
              src={images.cardStar}
              alt="Konten G"
              fill
              className="object-cover"
              priority
            />
          </div>

        </div>

        {/* RIGHT CARDS */}
        {/* <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-3 gap-6">
  
          <div className="relative w-full h-[330px] rounded-[32px] overflow-hidden">
            <Image
              src={images.cardLogin}
              alt="Konten G"
              fill
              className="object-cover"
              priority
            />
  
  
            <div className="w-full flex justify-center mt-12 relative z-10">
              <div className="bg-white px-8 py-3 rounded-xl shadow font-semibold">
                Login
              </div>
            </div>
  
            <button className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black text-white px-8 py-2 rounded-full text-sm z-10">
              Buat akun
            </button>
          </div>
  
  
          <div className="relative w-full h-[330px] rounded-[32px] overflow-hidden">
  
            <Image
              src={images.cardYT}
              alt="Konten G"
              fill
              className="object-cover"
              priority
            />
  
  
            <button className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black text-white px-8 py-2 rounded-full text-sm z-10">
              Beli produk
            </button>
          </div>
  
  
          <div className="relative w-full h-[330px] rounded-[32px] overflow-hidden">
  
            <Image
              src={images.cardStar}
              alt="Konten G"
              fill
              className="object-cover"
              priority
            />
  
            <button className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black text-white px-8 py-2 rounded-full text-sm z-10">
              Ikut undian
            </button>
          </div>
  
        </div> */}
      </div>
    </section>


  );
}
