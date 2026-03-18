"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

const countries = [
  {
    id: "portekiz",
    name: "Portekiz",
    visaName: "Portekiz Startup Vizesi",
    flagImg: "https://flagcdn.com/w40/pt.png",
    mapImg: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&q=80",
    stats: {
      ikamet: "2 Yıl",
      nufus: "Tüm Aile",
      mulkiyet: "Yok",
      konut: "3 Ay",
    },
  },
  {
    id: "almanya",
    name: "Almanya",
    visaName: "Almanya Startup Vizesi",
    flagImg: "https://flagcdn.com/w40/de.png",
    mapImg: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80",
    stats: {
      ikamet: "3 Yıl",
      nufus: "Tüm Aile",
      mulkiyet: "Var",
      konut: "4 Ay",
    },
  },
  {
    id: "estonya",
    name: "Estonya",
    visaName: "Estonya Startup Vizesi",
    flagImg: "https://flagcdn.com/w40/ee.png",
    mapImg: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=600&q=80",
    stats: {
      ikamet: "1 Yıl",
      nufus: "Tüm Aile",
      mulkiyet: "Yok",
      konut: "3 Ay",
    },
  },
  {
    id: "hollanda",
    name: "Hollanda",
    visaName: "Hollanda Startup Vizesi",
    flagImg: "https://flagcdn.com/w40/nl.png",
    mapImg: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=600&q=80",
    stats: {
      ikamet: "1 Yıl",
      nufus: "Tüm Aile",
      mulkiyet: "Yok",
      konut: "2 Ay",
    },
  },
  {
    id: "kanada",
    name: "Kanada",
    visaName: "Kanada Startup Vizesi",
    flagImg: "https://flagcdn.com/w40/ca.png",
    mapImg: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=600&q=80",
    stats: {
      ikamet: "Sınırsız",
      nufus: "Tüm Aile",
      mulkiyet: "Yok",
      konut: "12+ Ay",
    },
  },
  {
    id: "finlandiya",
    name: "Finlandiya",
    visaName: "Finlandiya Startup Vizesi",
    flagImg: "https://flagcdn.com/w40/fi.png",
    mapImg: "https://images.unsplash.com/photo-1473615695634-62d850c4d5a2?w=600&q=80",
    stats: {
      ikamet: "2 Yıl",
      nufus: "Tüm Aile",
      mulkiyet: "Yok",
      konut: "2 Ay",
    },
  },
];

// İstatistik ikonu
function StatIcon({ type }: { type: "calendar" | "people" | "home" | "clock" }) {
  if (type === "calendar")
    return (
      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    );
  if (type === "people")
    return (
      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    );
  if (type === "home")
    return (
      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    );
  return (
    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function StartupPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#F6F7F9] flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col">
        <div className="max-w-6xl mx-auto w-full px-5 md:px-8 py-10 flex flex-col gap-8">

          {/* ── Başlık ── */}
          <div className="flex flex-col items-center text-center gap-3">
            <span className="inline-flex items-center bg-orange-100 text-orange-600 text-[11px] font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full">
              Küresel Girişimcilik Fırsatları
            </span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
              Hangi Vize Asistan - Startup Vizesi Ülkeleri
            </h1>
            <p className="text-sm text-gray-500 max-w-lg leading-relaxed">
              Girişimciz için en uygun startup vizesi seçeneklerini keşfedin.
              Hayalinizdeki ekosistemi seçin, sürecinizi hemen başlatalım.
            </p>
          </div>

          {/* ── Ülke Kartları Grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {countries.map((country) => {
              const isSelected = selected === country.id;
              return (
                <div
                  key={country.id}
                  onClick={() => setSelected(isSelected ? null : country.id)}
                  className={`bg-white rounded-2xl border-2 overflow-hidden flex flex-col cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    isSelected
                      ? "border-orange-500 shadow-lg shadow-orange-100"
                      : "border-transparent shadow-sm hover:border-orange-300"
                  }`}
                >
                  {/* Harita / Görsel */}
                  <div className="relative h-44 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={country.mapImg}
                      alt={country.name}
                      className="w-full h-full object-cover"
                      style={{
                        filter: "saturate(0.55) hue-rotate(155deg) brightness(0.88) contrast(1.1)",
                      }}
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-900/30 to-transparent" />
                    {/* Seçili check */}
                    {isSelected && (
                      <div className="absolute top-3 right-3 w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center shadow-md">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                    {/* Bayrak */}
                    <div className="absolute bottom-3 left-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={country.flagImg}
                        alt={`${country.name} bayrağı`}
                        className="w-8 h-5 object-cover rounded shadow-md border border-white/30"
                      />
                    </div>
                  </div>

                  {/* İçerik */}
                  <div className="p-4 flex flex-col gap-3 flex-1">
                    {/* İstatistikler 2x2 */}
                    <div className="grid grid-cols-2 gap-2">
                      {/* İkamet */}
                      <div className="flex items-center gap-1.5">
                        <StatIcon type="calendar" />
                        <div>
                          <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">İKAMET</div>
                          <div className="text-xs font-bold text-gray-800">{country.stats.ikamet}</div>
                        </div>
                      </div>
                      {/* Nüfus */}
                      <div className="flex items-center gap-1.5">
                        <StatIcon type="people" />
                        <div>
                          <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">NÜFUS</div>
                          <div className="text-xs font-bold text-gray-800">{country.stats.nufus}</div>
                        </div>
                      </div>
                      {/* Mülkiyet */}
                      <div className="flex items-center gap-1.5">
                        <StatIcon type="home" />
                        <div>
                          <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">MÜLKİYET</div>
                          <div className="text-xs font-bold text-gray-800">{country.stats.mulkiyet}</div>
                        </div>
                      </div>
                      {/* Konut */}
                      <div className="flex items-center gap-1.5">
                        <StatIcon type="clock" />
                        <div>
                          <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">KONUT</div>
                          <div className="text-xs font-bold text-gray-800">{country.stats.konut}</div>
                        </div>
                      </div>
                    </div>

                    {/* Vize Butonu */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/dashboard`);
                      }}
                      className={`w-full flex items-center justify-center gap-2 text-white text-xs font-bold py-2.5 rounded-xl transition-all duration-200 mt-auto ${
                        isSelected
                          ? "bg-orange-600 shadow-md shadow-orange-200"
                          : "bg-orange-500 hover:bg-orange-600 shadow-sm shadow-orange-100 hover:shadow-md hover:shadow-orange-200 hover:-translate-y-0.5"
                      }`}
                    >
                      {country.visaName}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Alt CTA ── */}
          <div className="flex flex-col items-center gap-4 py-6">
            <h2 className="text-xl font-extrabold text-gray-900">
              Hala karar veremediniz mi?
            </h2>
            <button
              onClick={() => router.push("/onboarding")}
              className="flex items-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Kişiselleştirilmiş Yol Haritası Oluştur
            </button>
            <p className="text-xs text-gray-400">
              Asistanınız profilinize göre en iyi 3 seçeneği saniyeler içinde belirlesin.
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white mt-auto">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <div className="w-5 h-5 bg-orange-500 rounded flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Hangi Vize Asistan © 2024
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-400">
              {["Kullanım Koşulları", "Gizlilik Politikası", "Destek"].map((item) => (
                <a key={item} href="#" className="hover:text-gray-600 transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
