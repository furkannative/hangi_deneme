"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

// ── Navbar ─────────────────────────────────────────────────────
function DashboardNavbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-14 gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shadow-sm shadow-orange-200">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="font-bold text-gray-900 text-sm">Hangi Vize Asistan</span>
        </div>

        {/* Arama Çubuğu */}
        <div className="flex-1 max-w-sm hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
          <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Başvuru veya döküman ara..."
            className="bg-transparent text-sm text-gray-500 placeholder-gray-400 outline-none w-full"
          />
        </div>

        {/* Sağ */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Bildirim */}
          <button className="relative w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-all">
            <svg className="w-4.5 h-4.5" width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-orange-500 rounded-full" />
          </button>

          {/* Kullanıcı */}
          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="hidden sm:flex flex-col items-end leading-tight">
              <span className="text-sm font-semibold text-gray-800">Ahmet Yılmaz</span>
              <span className="text-[11px] text-orange-500 font-medium">Premium Üye</span>
            </div>
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-orange-200 flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmet&backgroundColor=orange"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ── Ana Sayfa ──────────────────────────────────────────────────
export default function DashboardPage() {
  const router = useRouter();

  const activeApplications = [
    {
      country: "Estonya",
      type: "Aile Birleşimi",
      flag: "https://flagcdn.com/w40/ee.png",
      progress: 75,
      status: "İncelemede",
      statusColor: "bg-orange-100 text-orange-600",
    },
    {
      country: "Estonya",
      type: "Şirket Kurulumu",
      flag: "https://flagcdn.com/w40/ee.png",
      progress: 40,
      status: "Döküman Eksik",
      statusColor: "bg-red-100 text-red-600",
    },
    {
      country: "Estonya",
      type: "Startup Vizesi",
      flag: "https://flagcdn.com/w40/ee.png",
      progress: 15,
      status: "Başvuru Hazırlık",
      statusColor: "text-gray-500",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F5F7] flex flex-col">
      <DashboardNavbar />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 py-7 flex flex-col gap-7">

        {/* ── Karşılama ── */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            Hoş geldin, Ahmet <span>👋</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Vize başvurularını ve süreçlerini buradan yönetebilirsin.
          </p>
        </div>

        {/* ── Yeni Vize Süreci Başlat ── */}
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-bold text-gray-900">Yeni Bir Vize Süreci Başlat</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Kart 1: Danışman */}
            <button className="bg-white border border-gray-200 rounded-2xl p-5 flex items-start gap-4 text-left hover:border-gray-300 hover:shadow-sm transition-all group">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-gray-200 transition-colors">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 leading-tight mb-1">Tüm Süreci Vize Danışmanına Devret</p>
                <p className="text-xs text-gray-400 leading-relaxed">Deneyimli kullanıcılar için manuel veri girişi ve takip.</p>
              </div>
            </button>

            {/* Kart 2: AI Asistan */}
            <button className="bg-orange-50 border border-orange-100 rounded-2xl p-5 flex items-start gap-4 text-left hover:border-orange-200 hover:shadow-sm transition-all group">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-200 transition-colors">
                <span className="text-xl">🤖</span>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 leading-tight mb-1">Asistan ile İlerle</p>
                <p className="text-xs text-gray-400 leading-relaxed">Yapay zeka rehberliğinde, adım adım vize hazırlığı.</p>
              </div>
            </button>

            {/* Kart 3: Sesli Asistan (aktif/seçili) */}
            <button
              onClick={() => router.push("/ai-voice")}
              className="bg-orange-500 rounded-2xl p-5 flex items-start gap-4 text-left hover:bg-orange-600 transition-all shadow-md shadow-orange-200 group"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight mb-1">Sesli Asistanla İlerle</p>
                <p className="text-xs text-white/70 leading-relaxed">Sesli komutlarla hızlı ve kolay vize başvuru hazırlığı.</p>
              </div>
            </button>
          </div>
        </section>

        {/* ── Popüler Vize Türleri ── */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-900">Popüler Vize Türleri</h2>
            <button className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors">
              Tümünü Gör
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { emoji: "🚀", title: "Girişimci Vizesi", desc: "Yurt dışında kendi işinizi kurmak için özel süreç." },
              { emoji: "💡", title: "Startup Vizesi", desc: "Yenilikçi ve ölçeklenebilir teknoloji girişimleri için." },
              { emoji: "🎓", title: "Öğrenci Vizesi", desc: "Yüksek lisans ve doktora eğitim süreçleri odaklı." },
              { emoji: "💰", title: "Yatırımcı Vizesi", desc: "Belirli sermaye yatırımıyla oturum ve vize imkanı." },
            ].map((item) => (
              <button
                key={item.title}
                className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col gap-3 text-left hover:border-orange-300 hover:shadow-sm transition-all group"
              >
                <span className="text-3xl">{item.emoji}</span>
                <div>
                  <p className="text-sm font-bold text-gray-900 mb-1">{item.title}</p>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ── Alt Bölüm: Aktif Başvurular + Önemli Tarihler ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Aktif Başvurular (geniş) */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">Aktif Başvurular</h2>
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
                </svg>
              </button>
            </div>

            {/* Tablo Başlıkları */}
            <div className="grid grid-cols-[1fr_100px_120px_40px] gap-3 px-5 py-2.5 bg-gray-50 border-b border-gray-100">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Ülke & Başvuru</span>
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">İlerleme</span>
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Durum</span>
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">İşlem</span>
            </div>

            {/* Tablo Satırları */}
            <div className="divide-y divide-gray-50">
              {activeApplications.map((app, index) => (
                <button
                  key={index}
                  onClick={() => router.push("/project-detail")}
                  className="w-full grid grid-cols-[1fr_100px_120px_40px] gap-3 items-center px-5 py-4 hover:bg-gray-50 transition-colors text-left"
                >
                  {/* Ülke & Başvuru */}
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-6 rounded-md overflow-hidden shadow-sm flex-shrink-0 border border-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={app.flag} alt={app.country} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{app.country}</p>
                      <p className="text-xs text-gray-400 truncate">{app.type}</p>
                    </div>
                  </div>

                  {/* İlerleme */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-gray-700">%{app.progress}</span>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden w-full">
                      <div
                        className="h-full bg-orange-400 rounded-full"
                        style={{ width: `${app.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Durum */}
                  <div>
                    <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full ${app.statusColor}`}>
                      {app.status}
                    </span>
                  </div>

                  {/* İşlem */}
                  <div className="flex justify-center">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Önemli Tarihler */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">Önemli Tarihler</h2>
            </div>

            <div className="flex-1 divide-y divide-gray-50">
              {/* Tarih 1 — Acil */}
              <div className="flex items-start gap-3 px-5 py-4">
                <div className="w-12 h-14 bg-orange-500 rounded-xl flex flex-col items-center justify-center flex-shrink-0 shadow-sm shadow-orange-200">
                  <span className="text-[10px] font-bold text-white/80 uppercase">ARA</span>
                  <span className="text-xl font-extrabold text-white leading-none">12</span>
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-sm font-bold text-gray-900 leading-tight mb-0.5">Banka Ekstresi Teslimi</p>
                  <p className="text-xs text-gray-400 mb-2 truncate">İngiltere Vize Başvurusu</p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                    KALAN 2 GÜN
                  </span>
                </div>
              </div>

              {/* Tarih 2 */}
              <div className="flex items-start gap-3 px-5 py-4">
                <div className="w-12 h-14 bg-gray-100 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">OCA</span>
                  <span className="text-xl font-extrabold text-gray-700 leading-none">05</span>
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-sm font-bold text-gray-900 leading-tight mb-0.5">Vize Randevusu</p>
                  <p className="text-xs text-gray-400 truncate">Almanya Konsolosluğu</p>
                </div>
              </div>

              {/* Tarih 3 */}
              <div className="flex items-start gap-3 px-5 py-4">
                <div className="w-12 h-14 bg-gray-100 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">OCA</span>
                  <span className="text-xl font-extrabold text-gray-700 leading-none">18</span>
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-sm font-bold text-gray-900 leading-tight mb-0.5">Referans Mektubu</p>
                  <p className="text-xs text-gray-400 truncate">Estonya Dijital Nomad</p>
                </div>
              </div>
            </div>

            {/* Takvime Git */}
            <div className="px-5 pb-4 pt-2">
              <button className="w-full border border-gray-200 rounded-xl py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all">
                Takvime Git
              </button>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}
