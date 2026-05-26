const items = [
  "Bersih Terjamin",
  "Tidak Tertukar",
  "Wangi Tahan Lama",
  "Gratis Antar Jemput",
  "Buka Setiap Hari",
  "Cuci Lipat & Cuci Setrika",
  "Express 3 Jam",
  "Profesional & Terpercaya",
];

export default function TrustBar() {
  const doubled = [...items, ...items];

  return (
    <div className="bg-brand-orange py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 text-white font-semibold text-sm px-6">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60 shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
