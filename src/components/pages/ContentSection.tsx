import { images } from "@/assets";
import Image from "next/image";
import { CONTENTSECTION } from "@/utils/textContent";

export default function ContentSection({ lang }: { lang: "id" | "en" }) {
  const Datalang = CONTENTSECTION[lang];
  const contentImages = [
    {
      src: images.conten1,
      alt: "A",
      className: "col-span-12 md:col-span-4 md:row-span-2",
    },
    {
      src: images.conten5,
      alt: "B",
      className: "col-span-6 md:col-span-5",
    },
    {
      src: images.conten4,
      alt: "C",
      className: "col-span-6 md:col-span-3",
    },
    {
      src: images.conten2,
      alt: "E",
      className: "col-span-6 md:col-span-4",
    },
    {
      src: images.conten3,
      alt: "F",
      className: "col-span-6 md:col-span-3",
    },
    {
      src: images.conten6,
      alt: "G",
      className: "col-span-6 md:col-span-1",
    },
  ];

  return (
    <section className="py-12 px-4 md:px-20 mx-auto max-w-full">
      <h2 className="text-2xl font-semibold mb-6 text-left">
        <span className="text-[#00A79D]">{Datalang.contentTitlePart1}</span>{" "}
        {Datalang.contentTitlePart2}
      </h2>

      <div
        className="
          grid grid-cols-12 gap-4
          auto-rows-[180px] 
          sm:auto-rows-[200px]
          md:auto-rows-[240px]
          lg:auto-rows-[300px]
        "
      >
        {contentImages.map((item, index) => (
          <div
            key={index}
            className={`${item.className} relative flex items-center justify-center overflow-hidden rounded-xl group cursor-pointer`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover transition-all duration-300 group-hover:blur-sm"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-blur bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white font-semibold text-lg select-none">
                {lang === "id" ? "Segera tersedia" : "Coming soon"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
