"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ResultPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F6F7F9] flex flex-col">
      {/* ── Navbar ── */}
      <nav className="w-full bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 md:px-10 flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shadow-sm shadow-orange-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="font-bold text-gray-900 text-base">Hangi Vize Asistan</span>
          </div>
        </div>
      </nav>

      {/* ── Ana İçerik ── */}
      <main className="flex-1 flex flex-col items-center px-4 py-8 md:py-10">
        <div className="w-full max-w-3xl flex flex-col gap-6">
          
          {/* ── Eşleşme rozeti + Başlık ── */}
          <div className="flex flex-col items-center text-center gap-3">
            {/* Yeşil rozet */}
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Mükemmel Eşleşme Bulundu
            </span>

            {/* Ana başlık */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              <span className="mr-2">🎉</span>
              Ahmet, sana özel{" "}
              <span className="text-gray-900">Finlandiya vizesini bulduk!</span>
            </h1>

            <p className="text-sm text-gray-500 max-w-md leading-relaxed">
              İnovatif iş fikrin ve girişimci profilinle Finlandiya&apos;nın teknoloji
              ekosistemi senin için mükemmel bir eşleşme.
            </p>
          </div>

          {/* ── Ana vize kartı ── */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex flex-col md:flex-row">
              
              {/* Sol — ülke görseli */}
              <div className="relative md:w-[280px] md:flex-shrink-0 h-52 md:h-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1561553590-267fc716698a?w=800&q=80"
                  alt="Finlandiya"
                  className="w-full h-full object-cover"
                />
                {/* Koyu gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Ülke etiketi — sol alt */}
                <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://flagcdn.com/w40/fi.png"
                    alt="Finlandiya bayrağı"
                    className="w-6 h-4 object-cover rounded-sm"
                  />
                  <span className="text-sm font-bold text-gray-800">
                    Finlandiya
                  </span>
                </div>
              </div>

              {/* Sağ — vize detayları */}
              <div className="flex-1 p-6 md:p-7 flex flex-col gap-5">
                
                {/* Başlık satırı */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-extrabold text-gray-900 mb-0.5">
                      Startup Vizesi
                    </h2>
                    <p className="text-sm text-gray-500 font-medium">
                      Finlandiya Girişimci Vizesi
                    </p>
                  </div>
                  {/* % eşleşme rozeti */}
                  <span className="flex-shrink-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm shadow-emerald-200">
                    94% Eşleşme
                  </span>
                </div>

                {/* Açıklama */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  Finlandiya Startup Vizesi, Avrupa&apos;nın en inovatif ülkelerinden
                  birinde işinizi büyütmeniz için tasarlanmıştır. Bu vize ile
                  Finlandiya&apos;nın yüksek yaşam kalitesinden ve güçlü
                  ekosisteminden faydalanabilirsiniz.
                </p>

                {/* Bilgi kutuları */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    {
                      icon: (
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ),
                      label: "SÜRE",
                      value: "2–4 Ay",
                    },
                    {
                      icon: (
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ),
                      label: "MALİYET",
                      value: "€350–€1000",
                    },
                    {
                      icon: (
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      ),
                      label: "ZORLUK",
                      value: "Seçici",
                    },
                  ].map((info) => (
                    <div
                      key={info.label}
                      className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1.5"
                    >
                      <div className="flex items-center gap-1.5">
                        {info.icon}
                        <span className="text-[10px] font-bold text-gray-400 tracking-wider">
                          {info.label}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-gray-800">
                        {info.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Aksiyon butonları */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => router.push("/project-detail")}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Vize Projemi Başlat
                    <span>🚀</span>
                  </button>
                  <button
                    onClick={() => router.push("/dashboard")}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 border border-gray-200 hover:border-gray-300 bg-white text-gray-700 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200"
                  >
                    Diğer Seçenekler
                    <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.198-.948 2.286-1.56.38-1.56 2.6 0 2.98a1.532 1.532 0 01.948 2.286c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.286.948c.38 1.56 2.6 1.56 2.98 0a1.533 1.533 0 012.286-.948c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.948-2.286c1.56-.38 1.56-2.6 0-2.98a1.532 1.532 0 01-.948-2.286c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.286-.948zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── Alt iki kart ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Gerekli Evraklar */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">
                  Gerekli Evraklar
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  NIF numarası, banka dökümü ve konaklama kanıtı gibi temel
                  belgeler listesi hazırlandı.
                </p>
              </div>
            </div>

            {/* 7/24 Uzman Desteği */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">
                  7/24 Uzman Desteği
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Başvuru sürecinin her adımında uzman vize{" "}
                  <Link
                    href="#"
                    className="text-orange-500 hover:underline font-medium"
                  >
                    danışmanlarımız yanında.
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-2 pb-4">
            <p className="text-xs text-gray-400">
              © 2024 Hangi Vize Asistan. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
