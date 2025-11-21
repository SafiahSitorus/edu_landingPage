import { images } from "@/assets";
import Image from "next/image";

export default function WaitlistSection() {
  return (
    <section className="relative overflow-hidden w-full bg-[#E8F0FF] backdrop-blur-xl py-20 flex flex-col items-center justify-center gap-10">

      {/* BACKGROUND KIRI ATAS */}
      <Image
        src={images.logoEdusav}
        alt="bg-left"
        width={900}
        height={900}
        className="absolute -top-40 -left-40 opacity-100 scale-125 rotate-12"
        priority
      />

      {/* BACKGROUND KANAN BAWAH */}
      <Image
        src={images.logoEdusav}
        alt="bg-right"
        width={900}
        height={900}
        className="absolute -bottom-40 -right-40 opacity-100 scale-125 -rotate-12"
        priority
      />

      {/* Konten Utama */}
      <div className="flex flex-col items-center text-center max-w-2xl px-4 relative z-10">
        <h2 className="text-3xl font-semibold text-teal-700">
          100 pertama beruntung
        </h2>

        <p className="text-gray-700 mt-2">
          Khusus untuk kamu <span className="font-semibold">100 pendaftar pertama</span> 
          akan mendapatkan 50 poin yang bisa kamu tukarkan kupon undian 
          dengan total hadiah senilai 100 juta. Masukkan email kamu untuk mengikuti program ini.
        </p>
      </div>

      {/* Input + Button */}
      <div className="flex items-center gap-3 relative z-10">
        <input
          type="email"
          placeholder="name@domain.com"
          className="px-4 py-2 rounded-md border border-gray-300 w-64 focus:outline-none"
        />
        <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-md">
          Kirim
        </button>
      </div>
    </section>
  );
}
