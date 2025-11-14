export default function Footer() {
  return (
    <footer className="bg-gray-50 py-8 px-6 text-sm text-gray-600">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <h3 className="font-bold text-primary mb-2">edusav</h3>
          <p>Platform terintegrasi untuk belajar, hiburan, dan hadiah.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Produk</h4>
          <ul>
            <li>Edutainment</li>
            <li>E-voucher</li>
            <li>Template digital</li>
            <li>Poin rewards</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Bantuan</h4>
          <ul>
            <li>Syarat & Ketentuan</li>
            <li>Kebijakan Privasi</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Sosial Media</h4>
          <p>@edusav_official</p>
        </div>
      </div>
      <div className="text-center text-xs mt-6 border-t pt-4">
        © 2025 PT Omarco Edusav Produk. All rights reserved.
      </div>
    </footer>
  );
}
