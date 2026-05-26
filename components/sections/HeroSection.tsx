const WA_NUMBER = "628158933330";
const WA_ORDER = encodeURIComponent(
  "Halo, saya mau order laundry sekarang di LaundryON Express Solo",
);
const WA_PRICE = encodeURIComponent(
  "Halo, saya ingin mengetahui harga laundry di LaundryON Express Solo",
);

export default function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
      {/* Background decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-orange/10 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-yellow/15 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              Buka Setiap Hari · Antar Jemput Gratis
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 mb-5">
              Laundry Express{" "}
              <span className="bg-linear-to-r from-brand-yellow to-brand-orange bg-clip-text text-transparent">
                Solo
              </span>
              <br />
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-700">
                Gratis Antar Jemput
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-lg">
              Solusi laundry kiloan praktis di Surakarta — tanpa ribet keluar
              rumah. Hemat waktu, hasil bersih maksimal, wangi tahan lama,
              layanan antar jemput{" "}
              <strong className="text-gray-800">gratis ongkir</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${WA_ORDER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-orange-600 text-white px-7 py-3.5 rounded-full font-bold text-base transition-all duration-200 shadow-lg shadow-orange-200 hover:shadow-orange-300 hover:-translate-y-0.5"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Order Sekarang
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${WA_PRICE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white px-7 py-3.5 rounded-full font-bold text-base transition-all duration-200 hover:-translate-y-0.5"
              >
                Cek Harga
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>

            {/* Stats Bar */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-gray-100">
              {[
                { value: "500+", label: "Pelanggan Puas" }, // TODO: Update with actual customer count
                { value: "5", label: "Area Layanan" },
                { value: "7", label: "Hari Beroperasi" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-extrabold text-brand-orange">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-gray-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Floating Cards */}
          <div className="relative flex items-center justify-center h-80 lg:h-auto">
            {/* Main floating card */}
            <div className="animate-float absolute top-4 right-4 lg:right-8 w-64 bg-white rounded-2xl shadow-2xl shadow-gray-200 p-5 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-brand-yellow to-brand-orange flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">
                    Express Ready
                  </div>
                  <div className="text-xs text-gray-500">
                    Mulai 3 Jam Selesai
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                {[
                  "Cuci bersih & rapi",
                  "Wangi tahan lama",
                  "Antar jemput gratis",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs text-gray-600"
                  >
                    <svg
                      className="w-4 h-4 text-green-500 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg
                    key={s}
                    className="w-3.5 h-3.5 text-brand-yellow"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-xs font-semibold text-gray-600 ml-1">
                  4.9/5
                </span>
              </div>
            </div>

            {/* Secondary floating card */}
            <div className="animate-float-delayed absolute bottom-4 left-4 lg:left-0 w-52 bg-linear-to-br from-brand-orange to-orange-600 rounded-2xl shadow-xl shadow-orange-200 p-4 text-white">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold">Kurir Siap OTW</div>
                  <div className="text-[10px] text-white/70">
                    5 area layanan Solo
                  </div>
                </div>
              </div>
              <div className="text-[10px] text-white/80">
                Colomadu · Kartasura · Manahan · Laweyan · Solo Baru
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
