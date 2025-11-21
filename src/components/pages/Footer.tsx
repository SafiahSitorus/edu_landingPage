import Image from "next/image";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { images } from "@/assets";

export default function Footer() {
  return (
    <footer className="max-w-1xl mx-auto px-12 py-10 text-sm text-gray-700">
        <div className="w-full flex items-center justify-between px-4 py-4">

        {/* LEFT */}
        <div className="flex flex-col gap-4">
          {/* Logo */}
          <Image
           src={images.heroEdusav}
            width={130}
            height={40}
            alt="edusav logo"
          />

          <div>
            <p className="font-semibold">Kantor Pusat - Menara Prima</p>
            <p>Jl. Dr. Ide Anak Agung Gede Agung Blok 6.2</p>
            <p>Kuningan Timur, Setiabudi</p>
            <p>Jakarta Selatan 12950</p>
          </div>

          <p className="text-xs text-gray-500 mt-5">
            © Copyright 2025 - PT Omarco Edusav Produk
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col justify-between items-start md:items-end gap-4">

          {/* Contact */}
          <div className="flex items-start gap-3">
            <div>
              <p className="font-semibold text-right md:text-left">Hubungi kami</p>
              <p><span className="font-semibold">WhatsApp:</span> +62812 3456 7890</p>
              <p><span className="font-semibold">Email:</span> kontak@edusav.com</p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 text-gray-700 text-lg mt-5">
            <FaInstagram className="cursor-pointer hover:text-gray-900" />
            <FaFacebookF className="cursor-pointer hover:text-gray-900" />
            <FaLinkedinIn className="cursor-pointer hover:text-gray-900" />
          </div>
        </div>
      </div>
    </footer>
  );
}
