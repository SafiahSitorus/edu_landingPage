import { images } from "@/assets";
import Image from "next/image";

export default function LotterySection({ lang }: { lang: "id" | "en" }) {
  return (
    <section className="px-6 md:px-16 py-12">
      <div
        className="
          bg-blue-50 rounded-lg 
          p-6 md:p-10 
          flex flex-col md:flex-row 
          items-start md:items-center 
          gap-8
        "
      >
        {/* LEFT */}
        <div className="flex-1 w-full">
          <div className="bg-white rounded-lg shadow p-4 pb-8 w-full">
            {/* Gambar */}
            <div className="relative w-full h-56 md:h-64">
              <Image
                src={images.doc}
                alt="Dokumentasi"
                fill
                className="object-cover rounded-md"
                priority
              />
            </div>

            {/* Label */}
            <p className="mt-4 text-sm text-gray-400">
              Dok. Periode 2023-2024
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex-1 w-full">
          <h2 className="text-2xl md:text-3xl font-semibold leading-snug mb-4">
            Program undian <span className="text-primary">eksklusif</span> untuk pengguna Edusav
          </h2>

          <p className="text-sm md:text-base text-gray-700 mb-5">
            Undian diadakan setiap bulan secara resmi dan terbuka demi memastikan
            proses yang adil bagi seluruh peserta.
          </p>

          <div className="bg-white rounded-lg shadow p-4 md:p-6 flex gap-4 md:gap-6 items-start">
            <Image
              src={images.kemensos}
              width={70}
              height={70}
              alt="Kemensos Logo"
              className="object-contain"
            />
            <p className="text-sm md:text-base text-gray-600">
              Program ini telah terdaftar dan diawasi oleh Kementerian Sosial
              Republik Indonesia (Kemensos RI) dengan nomor registrasi
              <span className="font-semibold"> 790/HUK-UND/2023</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
