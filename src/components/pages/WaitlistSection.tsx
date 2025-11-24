"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import { images } from "@/assets";
import Image from "next/image";
import { WAITLISTSECTION } from "@/utils/textContent";

const MySwal = withReactContent(Swal);

declare global {
  interface Window {
    launchlist: {
      open: () => void;
      onSubmitSuccess: ((callback: () => void) => void) | undefined;
      onSubmitFail: ((callback: () => void) => void) | undefined;
      submit: (data: { email: string }) => void;
    };
  }
}

export default function WaitlistSection({ lang }: { lang: "id" | "en" }) {
  const text = WAITLISTSECTION[lang];
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");

  // Pesan error validasi per bahasa
  const validationMessage =
    lang === "id"
      ? "Kamu harus memasukkan alamat email yang benar"
      : "You must enter valid email address";

  // Fungsi validasi sederhana email
  const validateEmail = (value: string) => {
    // Cek format email sederhana
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  useEffect(() => {
    if (window.launchlist) {
      if (typeof window.launchlist.onSubmitSuccess === "function") {
        window.launchlist.onSubmitSuccess(() => {
          setLoading(false);
          MySwal.fire({
            html: (
              <div className="text-center">
                <img
                  src="/mnt/data/d476031b-fcd3-41c9-baf2-887eff597a40.png"
                  alt="Sukses"
                  style={{ width: 80, height: 80, marginBottom: 16 }}
                />
                <h2>Kamu berhasil menjadi 100 pendaftar pertama</h2>
                <p>
                  Konfirmasi pendaftaran sudah kami kirim ke email kamu. Jangan
                  lupa cek inbox, ya.
                </p>
              </div>
            ),
            showCloseButton: true,
            showConfirmButton: false,
            width: 400,
          });
        });
      }

      if (typeof window.launchlist.onSubmitFail === "function") {
        window.launchlist.onSubmitFail(() => {
          setLoading(false);
          MySwal.fire({
            html: (
              <div className="text-center">
                <img
                  src="/mnt/data/d476031b-fcd3-41c9-baf2-887eff597a40.png"
                  alt="Gagal"
                  style={{ width: 80, height: 80, marginBottom: 16 }}
                />
                <h2>Kuota pendaftaran sudah penuh</h2>
                <p>
                  Terima kasih atas antusiasmenya. Nantikan program seru
                  lainnya di Instagram kami, ya!
                </p>
              </div>
            ),
            showCloseButton: true,
            showConfirmButton: false,
            width: 400,
          });
        });
      }
    }
  }, []);

  // Handle perubahan input email dengan validasi
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);

    if (value === "" || validateEmail(value)) {
      setEmailError("");
    } else {
      setEmailError(validationMessage);
    }
  };

  const handleSubmit = () => {
    if (!email || !validateEmail(email)) {
      setEmailError(validationMessage);
      return;
    }
    setLoading(true);

    if (window.launchlist && typeof window.launchlist.submit === "function") {
      window.launchlist.submit({ email });
    } else {
      setLoading(false);
      Swal.fire(
        "Error",
        "Widget Launchlist belum siap, coba refresh halaman.",
        "error"
      );
    }
  };

  return (
    <>
      <Script
        src="https://getlaunchlist.com/js/widget.js"
        strategy="afterInteractive"
      />

      <section
        className="
        relative overflow-hidden w-full 
        bg-[#E8F0FF] backdrop-blur-xl 
        py-16 md:py-24 
        h-[300px]
        flex flex-col items-center justify-center gap-10 px-4
      "
      >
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
            {text.title}
          </h2>

          <p className="text-gray-700 mt-3 text-sm md:text-base px-2">
            {text.description}
          </p>
        </div>

        {/* INPUT + BUTTON */}
        <div
          className="
          flex flex-col sm:flex-row 
          items-center justify-center 
          gap-3 w-full max-w-md relative z-10
        "
        >
          <div className="w-full sm:w-64">
            <input
              type="email"
              placeholder={text.placeholder}
              value={email}
              onChange={handleEmailChange}
              className={`px-4 py-2 rounded-md border w-full focus:outline-none ${
                emailError
                  ? "border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-gray-300"
              }`}
              disabled={loading}
            />
            {emailError && (
              <p className="text-red-600 text-sm mt-1">{emailError}</p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="
            bg-teal-600 hover:bg-teal-700 
            text-white px-6 py-2 rounded-md 
            w-full sm:w-auto
            disabled:opacity-50
          "
          >
            {loading ? (lang === "id" ? "Mengirim..." : "Sending...") : text.button}
          </button>
        </div>
      </section>
    </>
  );
}
