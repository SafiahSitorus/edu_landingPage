export default function LoyaltySection() {
  return (
    <section className="py-12 px-6 flex flex-col md:flex-row items-center justify-between py-16 px-4">
      <div className="md:w-1/2 space-y-4">
        <h2 className="text-3xl font-semibold">
          <span className="text-primary text-[#00A79D]">Poin loyalitas</span> untuk setiap aktivitas
        </h2>
        <p>
          Dari belajar hingga berbelanja, setiap aktivitas memberikan poin yang bisa ditukar dengan tiket undian.
        </p>
      </div>
      <div className="md:w-1/2 grid grid-cols-3 gap-4 mt-6 md:mt-0">
        {["Jadi member", "Beli konten", "Dapat koin"].map((text, i) => (
          <div key={i} className="border rounded-lg p-4 text-center text-sm">
            {text}
          </div>
        ))}
      </div>
    </section>
  );
}
