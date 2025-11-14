import React from "react";
import { images } from "@/assets";
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Tutorial video",
      feedback: "Belajar dan hiburan interaktif dalam satu pengalaman seru.",
      image: images.conten4
    },
    {
      name: "E-book",
      feedback: " Koleksi e-book yang mencakup novel hingga materi belajar untuk menemani berbagai kebutuhanmu.",
      image: images.conten4
    },
    {
      name: "E-voucher",
      feedback: " Beragam pilihan voucher yang tersedia untuk mendukung kebutuhan harianmu. ",
      image: images.conten4
    },
    {
      name: "Template digital",
      feedback: " Hemat waktu dengan template siap pakai untuk beragam kebutuhan.",
      image: images.conten4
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

  <div className=" mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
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
</section>


  );
}
