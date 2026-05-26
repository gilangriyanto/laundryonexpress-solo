import FadeInSection from "@/components/FadeInSection";

const areas = [
  {
    name: "Colomadu",
    description: "Dekat Bandara Adi Soemarmo. Melayani perumahan, kos mahasiswa, dan apartemen kawasan Colomadu.",
    emoji: "✈️",
    color: "from-blue-400 to-blue-600",
  },
  {
    name: "Kartasura",
    description: "Kawasan kampus dan perkantoran. Cocok untuk mahasiswa dan karyawan yang butuh laundry cepat.",
    emoji: "🎓",
    color: "from-purple-400 to-purple-600",
  },
  {
    name: "Manahan",
    description: "Pusat kota Solo, dekat Stadion Manahan. Melayani perumahan dan penghuni kos di sekitar pusat kota.",
    emoji: "🏟️",
    color: "from-green-400 to-green-600",
  },
  {
    name: "Laweyan",
    description: "Kawasan batik dan perumahan. Layanan premium untuk penghuni perumahan elit Laweyan dan sekitarnya.",
    emoji: "🏘️",
    color: "from-amber-400 to-amber-600",
  },
  {
    name: "Solo Baru",
    description: "Kawasan perumahan modern Sukoharjo. Layanan antar jemput untuk penghuni perumahan Solo Baru.",
    emoji: "🏡",
    color: "from-rose-400 to-rose-600",
  },
];

export default function AreaSection() {
  return (
    <section id="area" className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInSection className="text-center mb-14">
          <div className="inline-block bg-brand-yellow/20 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Area Layanan
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Kami Melayani{" "}
            <span className="bg-linear-to-r from-brand-yellow to-brand-orange bg-clip-text text-transparent">
              5 Area di Solo
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Kurir kami siap menjemput dan mengantarkan laundry kamu di seluruh area layanan berikut.
          </p>
        </FadeInSection>

        {/* Area Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-8">
          {areas.map((area, idx) => (
            <FadeInSection key={area.name} delay={`${idx * 80}ms`}>
              <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:-translate-y-1 h-full">
                <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${area.color} flex items-center justify-center text-2xl mb-4`}>
                  {area.emoji}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-1.5">{area.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{area.description}</p>
              </div>
            </FadeInSection>
          ))}
        </div>

        {/* Note */}
        <FadeInSection>
          <div className="flex items-start gap-3 bg-brand-yellow/10 border border-brand-yellow/30 rounded-xl px-5 py-4 max-w-2xl mx-auto">
            <svg className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-amber-800">
              <strong>Catatan:</strong> Hubungi kami terlebih dahulu untuk konfirmasi jangkauan area spesifik di lokasi kamu. Tim kami siap membantu!
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
