import Image from "next/image";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { images } from "@/assets";

export default function Footer({ lang }: { lang: "id" | "en" }) {
  return (
    <footer className="w-full px-6 md:px-20 py-10 text-sm text-gray-700">

      <div className="
        w-full 
        flex flex-col md:flex-row 
        items-start md:items-center 
        justify-between 
        gap-10 md:gap-20
      ">
        
        {/* LEFT */}
        <div className="flex flex-col gap-4 max-w-xs">
          
          {/* Logo */}
          <Image
            src={images.heroEdusav}
            width={150}
            height={50}
            alt="edusav logo"
          />

          <div>
            <p className="font-semibold">Kantor Pusat - Menara Prima</p>
            <p>Jl. Dr. Ide Anak Agung Gede Agung Blok 6.2</p>
            <p>Kuningan Timur, Setiabudi</p>
            <p>Jakarta Selatan 12950</p>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            © 2025 - PT Omarco Edusav Produk
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col items-start md:items-end gap-4">

          {/* Contact */}
          <div>
            <p className="font-semibold text-gray-800">Hubungi kami</p>
            <p><span className="font-semibold">WhatsApp:</span> +62812 3456 7890</p>
            <p><span className="font-semibold">Email:</span> kontak@edusav.com</p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 text-gray-700 text-xl mt-3">
            <FaInstagram className="cursor-pointer hover:text-black" />
            <FaFacebookF className="cursor-pointer hover:text-black" />
            <FaLinkedinIn className="cursor-pointer hover:text-black" />
          </div>

        </div>

      </div>
    </footer>
  );
}
