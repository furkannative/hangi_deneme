"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// ─────────────────────────────────────────────────────────────
// Navbar
// ─────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="w-full px-6 md:px-10 flex items-center justify-between h-[52px]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shadow-sm shadow-orange-200">
            <svg className="w-4 h-4" fill="none" stroke="white" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="font-bold text-gray-900 text-sm">Hangi Vize Asistan</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative text-gray-400 hover:text-gray-600 transition-colors p-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-orange-500 rounded-full" />
          </button>
          <div className="w-8 h-8 bg-orange-100 rounded-full border-2 border-orange-200 flex items-center justify-center">
            <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────
// Önemli Tarihler (sağ panel, paylaşımlı)
// ─────────────────────────────────────────────────────────────
function ImportantDates() {
  const dates = [
    {
      id: "banka",
      label: "BANKA EKSTRESİ TESLİMİ",
      date: "24 Mart 2024",
      icon: (
        <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      id: "nif",
      label: "NIF BAŞVURU GÜNÜ",
      date: "5 Nisan 2024",
      icon: (
        <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      id: "konsolosluk",
      label: "KONSOLOSLUK RANDEVUSU",
      date: "12 Nisan 2024",
      icon: (
        <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];
  return (
    <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className="text-sm font-extrabold text-gray-800">Önemli Tarihler</span>
      </div>
      <div className="flex flex-col gap-4">
        {dates.map((item, i) => (
          <div key={item.id}>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-white rounded-lg border border-orange-100 flex items-center justify-center flex-shrink-0 shadow-sm">
                {item.icon}
              </div>
              <div>
                <p className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">{item.label}</p>
                <p className="text-sm font-bold text-gray-800 mt-0.5">{item.date}</p>
              </div>
            </div>
            {i < dates.length - 1 && <div className="h-px bg-orange-100 mt-4" />}
          </div>
        ))}
      </div>
      <button className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-orange-200 text-orange-500 text-xs font-bold py-2.5 rounded-xl hover:bg-orange-100 transition-colors">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
        </svg>
        Takvime Ekle
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// YOL HARİTASI TAB
// ─────────────────────────────────────────────────────────────
type StepStatus = "completed" | "active" | "locked" | "waiting";
const STEPS: { id: string; title: string; desc: string; status: StepStatus; statusLabel: string; date?: string; hasButton: boolean; buttonDisabled?: boolean }[] = [
  { id: "basvuru", title: "Başvuru Hazırlığı", desc: "Gerekli evrak listesinin oluşturulması ve ön değerlendirme süreci tamamlandı.", status: "completed", statusLabel: "TAMAMLANDI", date: "12 OCAK", hasButton: false },
  { id: "gelir", title: "Gelir Kanıtı Toplama", desc: "Pasif gelir kaynaklarının (kira, temettü vb.) dokümanlarının hazırlanması.", status: "active", statusLabel: "DEVAM EDİYOR", hasButton: true, buttonDisabled: false },
  { id: "nif", title: "NIF ve Portekiz Banka Hesabı", desc: "Vergi kimlik numarası alımı ve uzaktan banka hesabı açılış süreci.", status: "locked", statusLabel: "SIRADAKI ADIM", hasButton: true, buttonDisabled: true },
  { id: "randevu", title: "Vize Randevusu", desc: "Konsolosluk görüşmesi ve biyometrik işlemlerin tamamlanması.", status: "waiting", statusLabel: "BEKLEMEDE", hasButton: false },
];

function StepIcon({ status }: { status: StepStatus }) {
  if (status === "completed")
    return (
      <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 shadow-sm shadow-orange-200 z-10">
        <svg className="w-5 h-5" fill="none" stroke="white" strokeWidth={3} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
    );
  if (status === "active")
    return (
      <div className="w-9 h-9 rounded-full border-2 border-orange-500 bg-white flex items-center justify-center flex-shrink-0 z-10">
        <div className="w-3.5 h-3.5 rounded-full bg-orange-500" />
      </div>
    );
  if (status === "locked")
    return (
      <div className="w-9 h-9 rounded-full border-2 border-gray-200 bg-white flex items-center justify-center flex-shrink-0 z-10">
        <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
    );
  return (
    <div className="w-9 h-9 rounded-full border-2 border-gray-200 bg-white flex items-center justify-center flex-shrink-0 z-10">
      <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    </div>
  );
}

function YolHaritasiTab() {
  const statusColors: Record<StepStatus, string> = { completed: "text-emerald-600", active: "text-orange-500", locked: "text-gray-400", waiting: "text-gray-400" };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        {STEPS.map((step, index) => {
          const isLast = index === STEPS.length - 1;
          const isDim = step.status === "locked" || step.status === "waiting";
          return (
            <div key={step.id} className="relative flex gap-4">
              {!isLast && <div className="absolute left-[17px] top-9 bottom-0 w-px bg-gray-100 z-0" />}
              <StepIcon status={step.status} />
              <div className={`flex-1 flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${isLast ? "pb-0" : "pb-8"}`}>
                <div className="flex flex-col gap-1.5">
                  <h3 className={`text-sm font-bold ${isDim ? "text-gray-400" : "text-gray-900"}`}>{step.title}</h3>
                  <p className={`text-xs leading-relaxed max-w-md ${isDim ? "text-gray-300" : "text-gray-500"}`}>{step.desc}</p>
                  <span className={`text-[10px] font-bold tracking-wider ${statusColors[step.status]}`}>
                    {step.statusLabel}{step.date ? ` • ${step.date}` : ""}
                  </span>
                </div>
                {step.hasButton && (
                  <button disabled={step.buttonDisabled}
                    className={`flex-shrink-0 text-xs font-bold px-5 py-2 rounded-lg transition-all duration-200 self-start ${step.buttonDisabled ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 text-white shadow-sm shadow-orange-200 hover:-translate-y-0.5"}`}>
                    Hizmet Al
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <ImportantDates />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// BELGELER TAB
// ─────────────────────────────────────────────────────────────
const hazirlikBelgeler = [
  { id: "pasaport", name: "Pasaport Fotokopisi", status: "done" },
  { id: "biyometrik", name: "Biyometrik Fotoğraf", status: "done" },
];
const basvuruBelgeler = [
  { id: "banka", name: "Banka Hesap Dökümü", status: "pending" },
  { id: "sabika", name: "Sabıka Kaydı (Apostilli)", status: "pending" },
  { id: "kira", name: "Kira Sözleşmesi / Konaklama Belgesi", status: "pending" },
];

function BelgelerTab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5">
      <div className="flex flex-col gap-4">
        {/* Progress */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-extrabold text-gray-900">Belge Tamamlanma Oranı</h3>
              <p className="text-xs text-gray-400 mt-0.5">Toplam 21 belgeden 12&apos;si hazır</p>
            </div>
            <span className="text-2xl font-extrabold text-orange-500">57%</span>
          </div>
          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden mt-3">
            <div className="h-full bg-orange-500 rounded-full" style={{ width: "57%" }} />
          </div>
        </div>

        {/* Upload alanı */}
        <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 hover:border-orange-300 transition-colors p-10 flex flex-col items-center gap-3 cursor-pointer">
          <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-gray-700">Dosyaları buraya sürükleyin veya bilgisayarınızdan seçin</p>
          <p className="text-xs text-gray-400">PDF, PNG, JPG (Maks. 10MB)</p>
        </div>

        {/* Hazırlık Belgeleri */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Hazırlık Belgeleri</span>
          </div>
          {hazirlikBelgeler.map((belge, i) => (
            <div key={belge.id} className={`flex items-center justify-between px-5 py-3.5 ${i < hazirlikBelgeler.length - 1 ? "border-b border-gray-50" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-800">{belge.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <button className="text-xs text-gray-500 hover:text-gray-800 font-medium transition-colors">Görüntüle</button>
                <button className="text-xs text-orange-500 hover:text-orange-600 font-bold transition-colors">Güncelle</button>
              </div>
            </div>
          ))}
        </div>

        {/* Başvuru Belgeleri */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Başvuru Belgeleri</span>
          </div>
          {basvuruBelgeler.map((belge, i) => (
            <div key={belge.id} className={`flex items-center justify-between px-5 py-3.5 ${i < basvuruBelgeler.length - 1 ? "border-b border-gray-50" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700">{belge.name}</span>
              </div>
              <button className="text-xs font-bold px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors shadow-sm shadow-orange-200">
                Yükle
              </button>
            </div>
          ))}
        </div>
      </div>
      <ImportantDates />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// EK HİZMETLER TAB
// ─────────────────────────────────────────────────────────────
const popularServices = [
  { id: "sirket", icon: "🏢", title: "Şirket Kuruluşu", price: "1.500 TL'den başlayan" },
  { id: "vergi", icon: "🏛️", title: "Vergi Danışmanlığı", price: "2.200 TL / Saat" },
];
const marketServices = [
  { id: "ceviri", icon: "🌐", title: "Çeviri Hizmetleri", desc: "Teknik, hukuki ve ticari çeviri", price: "450 TL", unit: "Sayfa başı" },
  { id: "hukuki", icon: "⚖️", title: "Hukuki Danışmanlık", desc: "Sözleşme yönetimi ve KVKK uyumu", price: "3.000 TL", unit: "Paket fiyatı" },
  { id: "dijital", icon: "📢", title: "Dijital Pazarlama", desc: "SEO, SEM ve Sosyal Medya yönetimi", price: "5.500 TL", unit: "Aylık" },
];

function EkHizmetlerTab() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-5">
      {/* Popüler Hizmetler */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-gray-900">Popüler Hizmetler</h3>
          <button className="text-sm text-orange-500 hover:text-orange-600 font-semibold transition-colors">Tümünü Gör</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {popularServices.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                  {s.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{s.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{s.price}</p>
                </div>
              </div>
              <button
                onClick={() => router.push("/add-detail")}
                className="flex-shrink-0 text-xs font-bold px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl shadow-sm shadow-orange-200 hover:-translate-y-0.5 transition-all duration-200"
              >
                Hizmet Al
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Hizmet Pazaryeri */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-extrabold text-gray-900">Hizmet Pazaryeri</h3>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {marketServices.map((s, i) => (
            <div key={s.id} className={`flex items-center justify-between px-5 py-4 gap-4 ${i < marketServices.length - 1 ? "border-b border-gray-50" : ""}`}>
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                  {s.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800">{s.title}</p>
                  <p className="text-xs text-gray-400 truncate">{s.desc}</p>
                </div>
              </div>
              <div className="text-right flex-shrink-0 hidden sm:block">
                <p className="text-sm font-bold text-gray-800">{s.price}</p>
                <p className="text-[10px] text-gray-400">{s.unit}</p>
              </div>
              <button
                onClick={() => router.push("/add-detail")}
                className="flex-shrink-0 text-xs font-semibold px-4 py-2 border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-800 rounded-lg bg-white hover:bg-gray-50 transition-all"
              >
                Hizmet Al
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="bg-orange-50 border border-orange-100 rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold text-gray-900">Aradığınızı bulamadınız mı?</p>
          <p className="text-xs text-gray-500 mt-1">İhtiyacınız olan özel hizmeti belirtin, size en uygun uzmanı bulalım.</p>
        </div>
        <button className="flex-shrink-0 text-sm font-bold px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl shadow-sm shadow-orange-200 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap">
          Özel Talep Oluştur
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TABS config
// ─────────────────────────────────────────────────────────────
const TABS = [
  {
    id: "yol-haritasi", label: "Yol Haritası",
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>,
  },
  {
    id: "belgeler", label: "Belgeler",
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  },
  {
    id: "ek-hizmetler", label: "Ek Hizmetler",
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  },
  {
    id: "kisiler", label: "Kişiler",
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  },
  {
    id: "ayarlar", label: "Ayarlar",
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  },
];

// ─────────────────────────────────────────────────────────────
// ANA SAYFA
// ─────────────────────────────────────────────────────────────
export default function ProjectDetailPage() {
  const [activeTab, setActiveTab] = useState("yol-haritasi");
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F2F3F5] flex flex-col">
      <Navbar />

      <main className="flex-1 w-full px-4 md:px-8 lg:px-12 py-6 flex flex-col gap-5 max-w-[1400px] mx-auto">

        {/* ── Geri Butonu ── */}
        <button
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors self-start"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Dashboard&apos;a Geri Dön
        </button>

        {/* ── Proje Başlık Kartı ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 md:px-8 py-5">

          {/* Üst satır: Bayrak + Bilgi + İlerleme */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              {/* Bayrak kutusu — gerçek bayrak görseli */}
              <div className="w-[60px] h-[60px] rounded-xl border border-gray-100 shadow-sm overflow-hidden flex-shrink-0 bg-gray-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://flagcdn.com/w80/pt.png"
                  alt="Portekiz bayrağı"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="inline-flex self-start items-center bg-orange-100 text-orange-600 text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded">
                  Aktif Başvuru
                </span>
                <h1 className="text-xl md:text-2xl font-extrabold text-gray-900 leading-tight">
                  Portugal D7 Visa
                </h1>
                <p className="text-xs text-gray-400 font-medium">
                  Pasif Gelir Vizesi &nbsp;•&nbsp; 2024 Dönemi
                </p>
              </div>
            </div>

            {/* İlerleme */}
            <div className="flex flex-col gap-1.5 sm:min-w-[200px] md:min-w-[240px]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">İlerleme Durumu</span>
                <span className="text-lg font-extrabold text-orange-500">35%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: "35%" }} />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-100 my-4" />

          {/* Tabs */}
          <div className="flex items-center gap-0 overflow-x-auto">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-1.5 px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                    isActive ? "text-orange-500" : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  <span className={isActive ? "text-orange-500" : "text-gray-400"}>{tab.icon}</span>
                  {tab.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-orange-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Tab İçeriği ── */}
        {activeTab === "yol-haritasi" && <YolHaritasiTab />}
        {activeTab === "belgeler" && <BelgelerTab />}
        {activeTab === "ek-hizmetler" && <EkHizmetlerTab />}

        {/* Diğer tablar */}
        {(activeTab === "kisiler" || activeTab === "ayarlar") && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 flex flex-col items-center gap-3 text-center">
            <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
              {TABS.find((t) => t.id === activeTab)?.icon}
            </div>
            <p className="text-sm font-semibold text-gray-600">{TABS.find((t) => t.id === activeTab)?.label} yakında eklenecek</p>
            <p className="text-xs text-gray-400">Bu sekme geliştirme aşamasındadır.</p>
          </div>
        )}

        {/* Footer */}
        <div className="text-center pb-4 pt-1">
          <p className="text-xs text-gray-400">
            © 2024 <span className="text-orange-500 font-medium">Hangi Vize Asistan</span> • Tüm hakları saklıdır.
          </p>
        </div>
      </main>
    </div>
  );
}
