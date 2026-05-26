"use client";

import { useState } from "react";

const WA_NUMBER = "628158933330";

type PackageType = "setrika" | "lipat";

interface PricingPackage {
  id: string;
  name: string;
  duration: string;
  priceSetrika: string; // TODO: Update with actual prices
  priceLipat: string; // TODO: Update with actual prices
  featured?: boolean;
  badge?: string;
  featuresSetrika: string[];
  featuresLipat: string[];
}

const packages: PricingPackage[] = [
  {
    id: "super-express-3jam",
    name: "Super Express",
    duration: "3 Jam",
    priceSetrika: "25.000", // TODO: Update with actual price
    priceLipat: "20.000", // TODO: Update with actual price
    featuresSetrika: [
      "Cuci bersih profesional",
      "Setrika rapi & licin",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
    featuresLipat: [
      "Cuci bersih profesional",
      "Dilipat rapi & presisi",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
  },
  {
    id: "express-6jam",
    name: "Express",
    duration: "6 Jam",
    priceSetrika: "15.000", // TODO: Update with actual price
    priceLipat: "12.000", // TODO: Update with actual price
    featured: true,
    badge: "Terpopuler",
    featuresSetrika: [
      "Cuci bersih profesional",
      "Setrika rapi & licin",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
    featuresLipat: [
      "Cuci bersih profesional",
      "Dilipat rapi & presisi",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
  },
  {
    id: "express-12jam",
    name: "Express",
    duration: "12 Jam",
    priceSetrika: "12.000", // TODO: Update with actual price
    priceLipat: "10.000", // TODO: Update with actual price
    featuresSetrika: [
      "Cuci bersih profesional",
      "Setrika rapi & licin",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
    featuresLipat: [
      "Cuci bersih profesional",
      "Dilipat rapi & presisi",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
  },
  {
    id: "express-24jam",
    name: "Express",
    duration: "24 Jam",
    priceSetrika: "8.000", // TODO: Update with actual price
    priceLipat: "6.000", // TODO: Update with actual price
    featuresSetrika: [
      "Cuci bersih profesional",
      "Setrika rapi & licin",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
    featuresLipat: [
      "Cuci bersih profesional",
      "Dilipat rapi & presisi",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
  },
  {
    id: "reguler",
    name: "Reguler",
    duration: "2-3 Hari",
    priceSetrika: "7.000", // TODO: Update with actual price
    priceLipat: "5.000", // TODO: Update with actual price
    featuresSetrika: [
      "Cuci bersih profesional",
      "Setrika rapi & licin",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
    featuresLipat: [
      "Cuci bersih profesional",
      "Dilipat rapi & presisi",
      "Dikemas rapi",
      "Wangi tahan lama",
      "Gratis antar jemput",
    ],
  },
];

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function PricingSection() {
  const [activeType, setActiveType] = useState<PackageType>("setrika");

  return (
    <section id="harga" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-block bg-brand-yellow/20 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Harga Transparan
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Pilih Paket{" "}
            <span className="bg-linear-to-r from-brand-yellow to-brand-orange bg-clip-text text-transparent">
              Sesuai Kebutuhanmu
            </span>
          </h2>
          <p className="text-gray-500 text-lg mb-6">
            Minimal 3 kg · Gratis antar jemput untuk semua paket
          </p>

          {/* Tab Toggle */}
          <div className="inline-flex bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setActiveType("setrika")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeType === "setrika"
                  ? "bg-brand-orange text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              Cuci Setrika
            </button>
            <button
              onClick={() => setActiveType("lipat")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeType === "lipat"
                  ? "bg-brand-orange text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              Cuci Lipat
            </button>
          </div>
        </div>

        {/* Cards: horizontal scroll on mobile, grid on desktop */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
          {packages.map((pkg) => {
            const price =
              activeType === "setrika" ? pkg.priceSetrika : pkg.priceLipat;
            const features =
              activeType === "setrika"
                ? pkg.featuresSetrika
                : pkg.featuresLipat;
            const waMsg = encodeURIComponent(
              `Halo, saya mau order paket ${pkg.name} ${pkg.duration} - ${activeType === "setrika" ? "Cuci Setrika" : "Cuci Lipat"} di LaundryON Express Solo`,
            );

            return (
              <div
                key={pkg.id}
                className={`relative shrink-0 w-64 lg:w-auto snap-start rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden ${
                  pkg.featured
                    ? "border-brand-orange bg-linear-to-b from-brand-orange to-orange-600 text-white shadow-2xl shadow-orange-200 scale-[1.02] lg:scale-105"
                    : "border-gray-200 bg-white text-gray-900 hover:shadow-lg hover:-translate-y-1"
                }`}
              >
                {/* Shimmer overlay on featured */}
                {pkg.featured && (
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-0 w-20 h-full bg-white/10 animate-shine-slide" />
                  </div>
                )}

                {/* Badge */}
                {pkg.badge && (
                  <div className="absolute top-3 right-3 bg-brand-yellow text-gray-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                    {pkg.badge}
                  </div>
                )}

                <div className="p-5 flex flex-col flex-1">
                  {/* Package name & duration */}
                  <div className="mb-4">
                    <div
                      className={`text-xs font-semibold uppercase tracking-wider mb-1 ${pkg.featured ? "text-white/70" : "text-gray-400"}`}
                    >
                      {pkg.name}
                    </div>
                    <div
                      className={`text-2xl font-extrabold ${pkg.featured ? "text-white" : "text-gray-900"}`}
                    >
                      {pkg.duration}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`text-xs font-medium ${pkg.featured ? "text-white/70" : "text-gray-400"}`}
                      >
                        Rp
                      </span>
                      <span
                        className={`text-2xl font-extrabold ${pkg.featured ? "text-white" : "text-gray-900"}`}
                      >
                        {price}
                      </span>
                      <span
                        className={`text-xs ${pkg.featured ? "text-white/70" : "text-gray-400"}`}
                      >
                        /kg
                      </span>
                    </div>
                    <div
                      className={`text-[10px] mt-0.5 ${pkg.featured ? "text-white/60" : "text-gray-400"}`}
                    >
                      Min. berat 3 kg
                    </div>
                  </div>

                  {/* Divider */}
                  <div
                    className={`border-t mb-4 ${pkg.featured ? "border-white/20" : "border-gray-100"}`}
                  />

                  {/* Features */}
                  <ul className="space-y-2 mb-5 flex-1">
                    {features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-center gap-2 text-xs ${pkg.featured ? "text-white/90" : "text-gray-600"}`}
                      >
                        <span
                          className={
                            pkg.featured
                              ? "text-brand-yellow"
                              : "text-green-500"
                          }
                        >
                          <CheckIcon />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* Order Button */}
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${waMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block text-center py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                      pkg.featured
                        ? "bg-white text-brand-orange hover:bg-brand-yellow"
                        : "bg-brand-orange text-white hover:bg-orange-600"
                    }`}
                  >
                    Order Sekarang
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        {/* <p className="text-center text-sm text-gray-400 mt-8">
          Harga belum termasuk pajak. Hubungi kami untuk paket khusus volume
          besar atau langganan bulanan.
        </p> */}
      </div>
    </section>
  );
}
