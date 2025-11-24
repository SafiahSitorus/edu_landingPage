import { images } from "@/assets";
import Image from "next/image";

export default function WaitlistSection({ lang }: { lang: "id" | "en" }) {
  return (
    <section className="
      relative overflow-hidden w-full 
      bg-[#E8F0FF] backdrop-blur-xl 
      py-16 md:py-24 
      h-[300px]
      flex flex-col items-center justify-center gap-10 px-4
    ">

      {/* BACKGROUND KIRI ATAS */}
      <Image
        src={images.logoEdusav}
        alt="bg-left"
        width={700}
        height={700}
        className="
          absolute -top-28 -left-40 opacity-20 
          scale-75 md:scale-100 md:opacity-100 
          rotate-360
        "
        priority
      />

      {/* BACKGROUND KANAN BAWAH */}
      <Image
        src={images.logoEdusav}
        alt="bg-right"
        width={700}
        height={700}
        className="
          absolute -bottom-28 -right-28 opacity-20 
          scale-75 md:scale-100 md:opacity-100 
          -rotate-180
        "
        priority
      />

      {/* TEXT UTAMA */}
      <div className="flex flex-col items-center text-center max-w-2xl relative z-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-teal-700">
          100 pertama beruntung
        </h2>

        <p className="text-gray-700 mt-3 text-sm md:text-base px-2">
          Khusus untuk kamu <span className="font-semibold">100 pendaftar pertama</span> 
          akan mendapatkan 50 poin yang bisa kamu tukarkan kupon undian 
          dengan total hadiah senilai 100 juta. Masukkan email kamu untuk mengikuti program ini.
        </p>
      </div>

      {/* INPUT + BUTTON */}
      <div className="
        flex flex-col sm:flex-row 
        items-center justify-center 
        gap-3 w-full max-w-md relative z-10
      ">
        <input
          type="email"
          placeholder="name@domain.com"
          className="
            px-4 py-2 rounded-md border border-gray-300 
            w-full sm:w-64 
            focus:outline-none
          "
        />
        <button className="
          bg-teal-600 hover:bg-teal-700 
          text-white px-6 py-2 rounded-md 
          w-full sm:w-auto
        ">
          Kirim
        </button>
      </div>

    </section>
  );
}
