"use client";

import Image from "next/image";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { images } from "@/assets";

export function Header({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 bg-white/30 backdrop-blur-lg ",
        className
      )}
    >
      {/* Gunakan flex + justify-between langsung pada container penuh */}
      <div className="w-full flex items-center justify-between px-4 md:px-10 py-4">

        <Image
          src={images.heroEdusav}
          alt="Edusav Logo"
          width={150}
          height={150}
          className="rounded-md"
        />

        {/* Tombol translate */}
        <div className="flex items-center gap-2 border border-gray-300 rounded-full px-3 py-1.5 bg-white/60 backdrop-blur-md shadow-sm">
          {/* Indonesia */}
          <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-primary transition">
            <Image
              src={images.IDflag}
              alt="Edusav Logo"
              width={15}
              height={15}
              className="rounded-md"
            />
            ID
          </button>

          <span className="text-gray-400">|</span>

          {/* English */}
          <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-primary transition">
            <Image
              src={images.ENflag}
              alt="Edusav Logo"
                width={15}
              height={15}
              className="rounded-md"
            />
            EN
          </button>
        </div>

      </div>
    </header>
  );
}
