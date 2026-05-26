import FadeInSection from "@/components/FadeInSection";

const WA_NUMBER = "628158933330";
const WA_DISPLAY = "+62 815-8933-330";
const MAPS_LINK = "https://maps.app.goo.gl/PqPt5GrPRJmHkDmM8";
const ADDRESS = "Jl. Adi Sumarmo Wetan No.158C, Kepoh, Tohudan, Kec. Colomadu, Kota Surakarta, Jawa Tengah 57135";
// TODO: Konfirmasi jam operasional yang sebenarnya
const HOURS = "Setiap hari, 07.00 – 21.00 WIB";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Jl.+Adi+Sumarmo+Wetan+No.158C,+Kepoh,+Tohudan,+Kec.+Colomadu,+Kota+Surakarta,+Jawa+Tengah+57135&output=embed&z=16";

export default function MapsSection() {
  return (
    <section id="lokasi" className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInSection className="text-center mb-12">
          <div className="inline-block bg-brand-yellow/20 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Lokasi Kami
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Mudah Ditemukan,{" "}
            <span className="bg-linear-to-r from-brand-yellow to-brand-orange bg-clip-text text-transparent">
              Gratis Diantarkan
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Tidak perlu repot datang ke sini — kami yang jemput ke lokasimu. Tapi kalau mau mampir, kami siap menyambut.
          </p>
        </FadeInSection>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          {/* Info Card */}
          <FadeInSection>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 h-full flex flex-col gap-5">
              <h3 className="text-lg font-bold text-gray-900">Informasi Lokasi</h3>

              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-brand-orange" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">Alamat</div>
                  <p className="text-sm text-gray-700 leading-relaxed">{ADDRESS}</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-brand-orange" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">Jam Operasional</div>
                  <p className="text-sm text-gray-700">{HOURS}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-brand-orange" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">WhatsApp</div>
                  <a
                    href={`https://wa.me/${WA_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-700 hover:text-brand-orange transition-colors font-medium"
                  >
                    {WA_DISPLAY}
                  </a>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100" />

              {/* Open Maps CTA */}
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-brand-orange hover:bg-orange-600 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 w-fit"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                Buka di Google Maps
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </FadeInSection>

          {/* Maps Embed */}
          <FadeInSection delay="100ms">
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-72 lg:h-full min-h-80">
              <iframe
                src={MAPS_EMBED}
                width="100%"
                height="100%"
                className="border-0 w-full h-full"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi LaundryON Express Solo"
              />
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
