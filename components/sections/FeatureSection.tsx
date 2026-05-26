import FadeInSection from "@/components/FadeInSection";

const features = [
  {
    title: "Express Same Day",
    description: "Pilihan layanan mulai 3 jam, 6 jam, 12 jam, hingga 24 jam. Laundry kamu selesai di hari yang sama.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
    ),
  },
  {
    title: "Gratis Antar Jemput",
    description: "Kurir kami siap datang ke lokasimu di area Colomadu, Kartasura, Manahan, Laweyan, dan Solo Baru — tanpa biaya tambahan.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
      </svg>
    ),
  },
  {
    title: "Cuci Lipat & Cuci Setrika",
    description: "Dua pilihan layanan sesuai kebutuhanmu. Cuci Lipat untuk sehari-hari, Cuci Setrika untuk tampil lebih profesional.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm0-10c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
      </svg>
    ),
  },
  {
    title: "Wangi Tahan Lama",
    description: "Menggunakan deterjen dan pewangi premium pilihan. Pakaianmu tetap segar dan wangi lebih lama setelah dicuci.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 22c-4.97 0-9-4.03-9-9 0-4.1 2.74-7.57 6.5-8.65V3h5v1.35C18.26 5.43 21 8.9 21 13c0 4.97-4.03 9-9 9zm-1-17.93V5h2v-.93C14.27 4.36 16 6.54 16 9h-2c0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.46 1.73-4.64 4-4.93z"/>
      </svg>
    ),
  },
  {
    title: "Order via WhatsApp",
    description: "Tidak perlu download aplikasi. Cukup chat WhatsApp dan tim kami langsung bantu proses pesananmu dengan cepat.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    title: "Buka 7 Hari Seminggu",
    description: "Kami buka setiap hari termasuk hari libur nasional. Laundry kamu tidak pernah ketinggalan jadwal.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
      </svg>
    ),
  },
];

export default function FeatureSection() {
  return (
    <section id="keunggulan" className="bg-brand-dark py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInSection className="text-center mb-14">
          <div className="inline-block bg-brand-yellow/20 text-brand-yellow px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Keunggulan Kami
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Kenapa Pilih{" "}
            <span className="bg-linear-to-r from-brand-yellow to-brand-orange bg-clip-text text-transparent">
              LaundryON Express?
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Kami hadir untuk mahasiswa, karyawan, keluarga, penghuni kos, hingga pemilik homestay yang butuh laundry cepat dan terpercaya.
          </p>
        </FadeInSection>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <FadeInSection key={feat.title} delay={`${idx * 80}ms`}>
              <div className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-yellow/30 rounded-2xl p-6 transition-all duration-300 h-full">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-brand-yellow to-brand-orange flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feat.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feat.description}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
