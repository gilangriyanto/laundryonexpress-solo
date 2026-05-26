import FadeInSection from "@/components/FadeInSection";

const testimonials = [
  {
    name: "Rizky Pratama",
    role: "Mahasiswa Universitas Sebelas Maret",
    avatar: "RP",
    avatarColor: "from-blue-400 to-blue-600",
    quote:
      "Sebagai mahasiswa yang sibuk, LaundryON Express Solo jadi penyelamat! Tinggal chat WA, kurir langsung jemput, dan pakaian sudah bersih dalam 6 jam. Wanginya tahan lama banget!",
    rating: 5,
  },
  {
    name: "Sari Dewi Rahayu",
    role: "Karyawan Swasta di Colomadu",
    avatar: "SD",
    avatarColor: "from-pink-400 to-rose-500",
    quote:
      "Sudah 3 bulan langganan dan tidak pernah kecewa. Pakaian kantor saya selalu rapi dan bersih. Layanan antar jemput gratis juga sangat membantu — tidak perlu repot lagi keluar rumah.",
    rating: 5,
  },
  {
    name: "Pak Hendra",
    role: "Pemilik Homestay di Solo Baru",
    avatar: "PH",
    avatarColor: "from-green-400 to-emerald-600",
    quote:
      "Untuk laundry sprei dan handuk tamu homestay saya, LaundryON Express adalah solusi terbaik. Pakaian tamu selalu bersih, tidak tertukar, dan tepat waktu. Tamu pun puas!",
    rating: 5,
  },
];

function StarIcon() {
  return (
    <svg className="w-4 h-4 text-brand-yellow" viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
    </svg>
  );
}

export default function TestimonialSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInSection className="text-center mb-14">
          <div className="inline-block bg-brand-yellow/20 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Testimoni Pelanggan
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Kata Mereka yang Sudah{" "}
            <span className="bg-linear-to-r from-brand-yellow to-brand-orange bg-clip-text text-transparent">
              Mencoba
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Bergabung bersama ratusan pelanggan puas di Solo yang sudah mempercayakan laundry mereka kepada kami.
          </p>
        </FadeInSection>

        {/* Testimonial Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <FadeInSection key={t.name} delay={`${idx * 100}ms`}>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow duration-300 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-gray-700 text-sm leading-relaxed mb-6 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  <div className={`w-10 h-10 rounded-full bg-linear-to-br ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
