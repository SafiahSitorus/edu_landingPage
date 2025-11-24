import React from "react";
import { images } from "@/assets";
import Image from "next/image";
import { TESTIMONIALSECTION } from "@/utils/textContent";

export default function Testimonials({ lang }: { lang: "id" | "en" }) {
  const text = TESTIMONIALSECTION[lang];

  // Mapping gambar sesuai urutan items
  const testimonialImages = [
    images.contentVideo,
    images.contentEbook,
    images.contentEvoucher,
    images.contentTemplate,
  ];

  return (
    <section className="py-16 px-4 md:px-20 mx-auto relative overflow-hidden">
      {/* Background kiri */}
      <div className="absolute left-0 top-0 w-[300px] md:w-[500px] h-full opacity-20 md:opacity-100 -z-10">
        <Image src={images.logoEdusav} alt="BG Left" fill className="object-contain" />
      </div>

      {/* TITLE */}
      <h2 className="text-2xl font-semibold mb-6 text-left">
        <span className="text-[#00A79D]">{text.topTitlePart1}</span> {text.topTitlePart2}
      </h2>

      {/* TESTIMONIAL GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
        {text.items.map((item, index) => (
          <div key={index} className="flex flex-col">
            <div className="w-full h-48 overflow-hidden rounded-xl">
              <Image
                src={testimonialImages[index]}
                alt={item.name}
                width={400}
                height={300}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-3 font-bold">{item.name}</p>
            <p className="text-sm text-gray-600">{item.feedback}</p>
          </div>
        ))}
      </div>

      {/* BOTTOM SECTION */}
      <div className="py-20 flex flex-col md:flex-row items-start justify-between gap-10 mt-10">
        {/* LEFT TEXT */}
        <div className="md:w-1/2 space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            <span className="text-[#00A79D]">{text.bottomTitlePart1}</span>
            <br />
            {text.bottomTitlePart2}
          </h2>

          <p className="text-gray-700 max-w-md">{text.bottomDescription}</p>

          <button className="border border-[#00A79D] text-[#00A79D] px-5 py-2 rounded-lg hover:bg-[#00A79D] hover:text-white transition">
            {text.bottomButton}
          </button>
        </div>

        {/* RIGHT CARDS */}
        <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-3 gap-6 ">
          {[images.cardLogin, images.cardYT, images.cardStar].map((img, i) => (
            <div key={i} className="rounded-[32px] overflow-hidden">
              <Image
                src={img}
                alt={`Card ${i}`}
                width={400}
                height={330}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
