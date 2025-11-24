import React from "react";
import { images } from "@/assets";
import Image from "next/image";

export default function Testimonials({ lang }: { lang: "id" | "en" }) {
  const testimonials = [
    {
      name: "Tutorial video",
      feedback: "Belajar dan hiburan interaktif dalam satu pengalaman seru.",
      image: images.contentVideo,
    },
    {
      name: "E-book",
      feedback:
        "Koleksi e-book yang mencakup novel hingga materi belajar untuk menemani berbagai kebutuhanmu.",
      image: images.contentEbook,
    },
    {
      name: "E-voucher",
      feedback:
        "Beragam pilihan voucher yang tersedia untuk mendukung kebutuhan harianmu.",
      image: images.contentEvoucher,
    },
    {
      name: "Template digital",
      feedback: "Hemat waktu dengan template siap pakai untuk beragam kebutuhan.",
      image: images.contentTemplate,
    },
  ];

  return (
    <section className="py-16 px-4 md:px-20 mx-auto relative overflow-hidden">
      {/* Background kiri */}
      <div className="absolute left-0 top-0 w-[300px] md:w-[500px] h-full opacity-20 md:opacity-100 -z-10">
        <Image
          src={images.logoEdusav}
          alt="BG Left"
          fill
          className="object-contain"
        />
      </div>

      {/* TITLE */}
      <h2 className="text-2xl font-semibold mb-6 text-left relative z-">
        <span className="text-[#00A79D]">Pilihan unggulan</span> untuk kamu
      </h2>

      {/* TESTIMONIAL GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
        {testimonials.map((t) => (
          <div key={t.name} className="flex flex-col">
            <div className="w-full h-48 overflow-hidden rounded-xl">
              <Image
                src={t.image}
                alt={t.name}
                width={400}
                height={300}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-3 font-bold">{t.name}</p>
            <p className="text-sm text-gray-600">{t.feedback}</p>
          </div>
        ))}
      </div>

      {/* BOTTOM SECTION */}
      <div className="py-20 flex flex-col md:flex-row items-start justify-between gap-10">
        {/* LEFT TEXT */}
        <div className="md:w-1/2 space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            <span className="text-[#00A79D]">Poin loyalitas</span>
            <br />
            untuk setiap aktivitas
          </h2>

          <p className="text-gray-700 max-w-md">
            Dari belajar hingga berbelanja, setiap aktivitas memberimu poin yang
            bisa ditukar dengan kupon untuk mendapatkan kesempatan menang
            undian.
          </p>

          <button className="border border-[#00A79D] text-[#00A79D] px-5 py-2 rounded-lg hover:bg-[#00A79D] hover:text-white transition">
            Pelajari lebih lanjut
          </button>
        </div>

        {/* RIGHT CARDS */}
        <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* CARD 1 */}
          <div className="rounded-[32px] overflow-hidden">
            <Image
              src={images.cardLogin}
              alt="Card Login"
              width={400}
              height={330}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          {/* CARD 2 */}
          <div className="rounded-[32px] overflow-hidden">
            <Image
              src={images.cardYT}
              alt="Card Video"
              width={400}
              height={330}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          {/* CARD 3 */}
          <div className="rounded-[32px] overflow-hidden">
            <Image
              src={images.cardStar}
              alt="Card Star"
              width={400}
              height={330}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
