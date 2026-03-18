"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AddDetailPage() {
  const router = useRouter();
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* ── Header ── */}
      <header className="w-full border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shadow-sm shadow-orange-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="font-bold text-gray-900 text-sm">HANGİ VİZE ASİSTAN</span>
          </div>

          {/* Sağ */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-semibold text-gray-700">Güvenli Ödeme Sayfası</span>
            </div>
            <button className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ── Ana İçerik ── */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-8 lg:gap-12">
          
          {/* ── Sol Kolon: Hizmet Detayı ── */}
          <div className="flex flex-col gap-6">
            {/* Tag */}
            <span className="inline-flex self-start items-center bg-orange-100 text-orange-600 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
              HİZMET DETAYI
            </span>

            {/* Başlık */}
            <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
              İş Planı Hazırlama
            </h1>

            {/* Açıklama */}
            <p className="text-sm text-gray-600 leading-relaxed">
              Profesyonel vize dokümantasyonu ve girişimciler için stratejik iş modelleme hizmeti. Global standartlarda, onay odaklı profesyonel yaklaşım.
            </p>

            {/* Neler Dahil */}
            <div className="flex flex-col gap-3">
              <h2 className="text-base font-bold text-gray-900">Neler Dahil?</h2>
              <div className="flex flex-col gap-3">
                {[
                  "Kapsamlı 15 sayfalık iş planı",
                  "3 yıllık finansal projeksiyonlar",
                  "Pazar analizi ve SWOT analizi",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tahmini Teslim Süresi */}
            <div className="bg-orange-500 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-bold text-white/80 uppercase tracking-wider mb-1">
                  TAHMİNİ TESLİM SÜRESİ
                </p>
                <p className="text-xl font-extrabold text-white">5 İş Günü</p>
              </div>
            </div>

            {/* Görüşme Planla Butonu */}
            <button className="w-full border-2 border-gray-200 rounded-xl py-3.5 flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all">
              <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Bu Hizmetle İlgili Görüşme Planla
            </button>
          </div>

          {/* ── Dikey Çizgi ── */}
          <div className="hidden lg:block w-px bg-gray-200" />

          {/* ── Sağ Kolon: Ödeme Bilgileri ── */}
          <div className="flex flex-col gap-6">
            {/* Başlık */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Ödeme Bilgileri</h2>
              <div className="flex items-center gap-2">
                <button className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <button className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Form */}
            <div className="flex flex-col gap-4">
              {/* Kart Sahibi Adı */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">Kart Sahibi Adı</label>
                <input
                  type="text"
                  placeholder="Ad Soyad"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Kart Numarası */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">Kart Numarası</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    value={cardNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\s/g, "").replace(/\D/g, "");
                      const formatted = value.match(/.{1,4}/g)?.join(" ") || value;
                      setCardNumber(formatted);
                    }}
                    maxLength={19}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-20 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                    <div className="w-7 h-5 bg-gray-200 rounded border border-gray-300" />
                    <div className="w-7 h-5 bg-gray-200 rounded border border-gray-300" />
                  </div>
                </div>
              </div>

              {/* Son Kullanma ve CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-700">Son Kullanma</label>
                  <input
                    type="text"
                    placeholder="AA/YY"
                    value={expiry}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, "");
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + "/" + value.slice(2, 4);
                      }
                      setExpiry(value);
                    }}
                    maxLength={5}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-700">CVV</label>
                  <input
                    type="text"
                    placeholder="***"
                    value={cvv}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "").slice(0, 3);
                      setCvv(value);
                    }}
                    maxLength={3}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Toplam Ödenecek */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <span className="text-sm font-semibold text-gray-600">Toplam Ödenecek</span>
              <span className="text-2xl font-extrabold text-gray-900">₺5,400</span>
            </div>

            {/* Güvenle Öde Butonu */}
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-base py-4 rounded-xl shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              ₺5,400 Güvenle Öde
            </button>

            {/* Güvenlik Rozetleri */}
            <div className="flex items-center justify-center gap-6 pt-2">
              {[
                { icon: "🔒", text: "PCI-DSS COMPLIANT" },
                { icon: "🔐", text: "SSL SECURE 256-BIT" },
                { icon: "🛡️", text: "SECURE 3D" },
              ].map((badge, index) => (
                <div key={index} className="flex flex-col items-center gap-1">
                  <span className="text-lg">{badge.icon}</span>
                  <span className="text-[9px] font-semibold text-gray-400 text-center leading-tight">
                    {badge.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Güvenlik Mesajı */}
            <p className="text-xs text-gray-400 text-center leading-relaxed">
              Ödemeniz 256-bit SSL sertifikası ile korunmaktadır. Bilgileriniz asla saklanmaz.
            </p>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="w-full border-t border-gray-100 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            ©2024 Hangi Vize Asistan. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
              Kullanım Koşulları
            </Link>
            <Link href="#" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="#" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
              İletişim
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
