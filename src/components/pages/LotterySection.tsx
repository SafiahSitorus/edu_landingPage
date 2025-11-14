import { images } from "@/assets";
import Image from "next/image";


export default function LotterySection() {
  return (
<section className="py-12 px-6 md:flex md:items-center md:justify-between bg-blue-50 gap-8">

  {/* KIRI */}
  <div className="flex-1">
    <div className="rounded-lg shadow bg-white p-4 pb-8">
      
      {/* Gambar */}
      <div className="relative w-full h-56 md:h-50">
        <Image
          src={images.conten2}
          alt="Konten B"
          fill
          className="object-cover rounded-md"
          priority
        />
      </div>

      {/* Label di bawah dengan jarak lebih besar */}
      <p className="mt-4 text-sm text-gray-300">
       Dok. Periode 2023-2024
      </p>
    </div>
  </div>

  {/* KANAN */}
  <div className="flex-1">
    <h2 className="text-2xl font-semibold mb-4">
      Program undian <span className="text-primary">eksklusif</span> untuk pengguna Edusav
    </h2>
    <p className="text-sm text-gray-700">
      Undian diadakan setiap bulan secara resmi dan terbuka untuk memastikan proses yang adil bagi seluruh peserta.
    </p>
  </div>

</section>



  );
}
