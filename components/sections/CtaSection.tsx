import FadeInSection from "@/components/FadeInSection";

const WA_NUMBER = "628158933330";
const WA_MSG = encodeURIComponent("Halo, saya siap order laundry di LaundryON Express Solo! Mohon info lebih lanjut.");

export default function CtaSection() {
  return (
    <section className="bg-linear-to-br from-brand-orange to-orange-600 py-16 lg:py-24 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-brand-yellow/20 rounded-full translate-x-1/2 translate-y-1/2 blur-2xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeInSection>
          {/* Icon */}
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm0-10c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
            </svg>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            Siap Laundry Tanpa Ribet
            <br />
            <span className="text-brand-yellow">Hari Ini?</span>
          </h2>

          {/* Subtext */}
          <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Hemat waktu, hasil bersih maksimal, wangi tahan lama — layanan antar jemput gratis langsung ke pintumu di Solo.
          </p>

          {/* Trust points */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {["✓ Gratis Antar Jemput", "✓ Express 3 Jam", "✓ Buka 7 Hari", "✓ Tidak Tertukar"].map((item) => (
              <span key={item} className="text-white/90 text-sm font-semibold bg-white/15 px-3 py-1.5 rounded-full">
                {item}
              </span>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-brand-orange hover:bg-brand-yellow hover:text-gray-900 px-8 py-4 rounded-full font-extrabold text-lg transition-all duration-200 shadow-xl shadow-orange-800/30 hover:shadow-2xl hover:-translate-y-1"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat WhatsApp Sekarang
          </a>

          <p className="mt-4 text-white/60 text-sm">
            Respon cepat · Buka setiap hari
          </p>
        </FadeInSection>
      </div>
    </section>
  );
}
