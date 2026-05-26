import Image from "next/image";
import FadeInSection from "@/components/FadeInSection";

const images = [
  {
    src: "/image1.jpeg",
    alt: "Proses Cuci Kiloan LaundryON Express Solo",
    wide: true,
  },
  {
    src: "/image2.jpeg",
    alt: "Hasil Laundry Bersih & Rapi",
    wide: false,
  },
  {
    src: "/image3.jpeg",
    alt: "Tim Profesional LaundryON Express Solo",
    wide: false,
  },
  {
    src: "/image4.jpeg",
    alt: "Layanan Antar Jemput Gratis",
    wide: true,
  },
];

export default function GallerySection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInSection className="text-center mb-12">
          <div className="inline-block bg-brand-yellow/20 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Galeri
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Hasil Kerja yang{" "}
            <span className="bg-linear-to-r from-brand-yellow to-brand-orange bg-clip-text text-transparent">
              Berbicara Sendiri
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Setiap pakaian ditangani dengan penuh perhatian — bersih, rapi, dan wangi tahan lama.
          </p>
        </FadeInSection>

        {/* Gallery Grid
            Desktop layout (3 cols):
              [  image1 wide  ] [image2]
              [image3] [  image4 wide  ]
        */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {images.map((img, idx) => (
            <FadeInSection
              key={img.src}
              delay={`${idx * 80}ms`}
              className={img.wide ? "col-span-2 lg:col-span-2" : "col-span-1"}
            >
              <div
                className={`relative rounded-2xl overflow-hidden h-52 sm:h-64 lg:h-72 group ${
                  img.wide ? "" : ""
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes={
                    img.wide
                      ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  }
                />
                {/* Subtle overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
