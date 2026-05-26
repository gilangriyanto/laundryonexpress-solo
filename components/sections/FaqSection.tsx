"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Area mana saja yang dilayani LaundryON Express Solo?",
    answer:
      "Kami melayani 5 area di Solo dan sekitarnya: Colomadu, Kartasura, Manahan, Laweyan, dan Solo Baru. Untuk lokasi spesifik yang belum disebutkan, silakan hubungi kami terlebih dahulu via WhatsApp untuk konfirmasi jangkauan.",
  },
  {
    question: "Berapa lama proses pengerjaan laundry?",
    answer:
      "Kami menyediakan beberapa pilihan durasi sesuai kebutuhanmu: Super Express 3 Jam, Express 6 Jam, Express 12 Jam, Express 24 Jam, dan Reguler 2–3 Hari. Pilih paket yang paling sesuai dengan waktu kamu.",
  },
  {
    question: "Apakah ada biaya antar jemput?",
    answer:
      "Tidak ada! Layanan antar jemput sepenuhnya gratis untuk semua paket di semua area layanan kami. Kamu tidak perlu keluar rumah — kurir kami yang datang ke lokasimu.",
  },
  {
    question: "Apa perbedaan layanan Cuci Lipat dan Cuci Setrika?",
    answer:
      "Cuci Lipat: pakaian dicuci bersih lalu dilipat rapi dan dikemas — cocok untuk pakaian sehari-hari. Cuci Setrika: pakaian dicuci bersih lalu disetrika hingga licin dan rapi — cocok untuk pakaian kerja, kemeja, atau baju formal.",
  },
  {
    question: "Bagaimana jaminan pakaian tidak tertukar?",
    answer:
      "Setiap order diberi label identitas unik dan diproses secara terpisah. Kami memastikan pakaianmu tidak tercampur dengan milik pelanggan lain dari awal penjemputan hingga pengantaran. Jika ada kendala, kami bertanggung jawab penuh.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-brand-yellow/20 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Pertanyaan yang Sering{" "}
            <span className="bg-linear-to-r from-brand-yellow to-brand-orange bg-clip-text text-transparent">
              Ditanyakan
            </span>
          </h2>
          <p className="text-gray-500 text-lg">
            Tidak menemukan jawaban yang kamu cari? Chat kami langsung via WhatsApp.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                open === idx ? "border-brand-orange shadow-sm" : "border-gray-200"
              }`}
            >
              <button
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className={`text-sm font-semibold leading-snug ${open === idx ? "text-brand-orange" : "text-gray-900"}`}>
                  {faq.question}
                </span>
                <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${open === idx ? "bg-brand-orange rotate-45" : "bg-gray-100"}`}>
                  <svg
                    className={`w-3.5 h-3.5 ${open === idx ? "text-white" : "text-gray-600"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  open === idx ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
