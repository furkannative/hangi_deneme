"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// ── Tip tanımları ──────────────────────────────────────────────
interface OnboardingData {
  purpose: string[];
  timeline: string;
  countries: string[];
  budget: string;
  experience: string;
}

// ── Adım başına sol panel konfigürasyonu ───────────────────────
const panelConfig = [
  {
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80",
    title: "Hayalini Keşfet.",
    subtitle:
      "Hangi Vize Asistan ile hayalindeki ülkeye giden en kısa yolu birlikte planlayalım.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80",
    title: "Amacına Göre Şekilleniyoruz.",
    subtitle:
      "Her yolculuğun farklı bir hikayesi vardır. Sizin hikayeniz için en doğru vize yolunu buluyoruz.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    title: "Doğru Zamanlama, Doğru Planlama.",
    subtitle:
      "Vize süreçleri zaman ister. Zamanı en verimli şekilde kullanmanız için yanınızdayız.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    title: "Geleceğinizi Birlikte Planlayalım.",
    subtitle:
      "Size en uygun vize tipini ve ülkeyi bulmak için sadece birkaç adım kaldı.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80",
    title: "Bütçenize Uygun Çözümler.",
    subtitle:
      "Her bütçeye uygun vize ve göç seçenekleri için kapsamlı rehberlik sunuyoruz.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200&q=80",
    title: "Yolculuğunuz Başlıyor!",
    subtitle:
      "Profiliniz hazır. Artık kişiselleştirilmiş vize önerilerinize ulaşabilirsiniz.",
  },
];

// ── Seçenek verileri ───────────────────────────────────────────
const purposes = [
  { id: "digital-nomad", label: "Dijital Göçebe", emoji: "🚀" },
  { id: "education", label: "Eğitim", emoji: "🎓" },
  { id: "investment", label: "Yatırım", emoji: "💰" },
  { id: "job-search", label: "İş Arama", emoji: "🌍" },
  { id: "entrepreneurship", label: "Girişimcilik", emoji: "💡" },
  { id: "career", label: "Kariyer", emoji: "📈" },
];

const timelines = [
  { id: "0-3", label: "0–3 Ay", desc: "Acil başvuru" },
  { id: "3-6", label: "3–6 Ay", desc: "Yakın dönem" },
  { id: "6-12", label: "6–12 Ay", desc: "Orta vadeli" },
  { id: "12+", label: "1 Yıldan Fazla", desc: "Uzun vadeli" },
];

const countries = [
  {
    id: "portugal",
    name: "Portekiz",
    flag: "🇵🇹",
    tag: "KOLAY VİZE",
    img: "https://flagcdn.com/w80/pt.png",
  },
  {
    id: "germany",
    name: "Almanya",
    flag: "🇩🇪",
    tag: "DÜŞÜK VERGİ",
    img: "https://flagcdn.com/w80/de.png",
  },
  {
    id: "estonia",
    name: "Estonya",
    flag: "🇪🇪",
    tag: "DİJİTAL GÖÇEBE",
    img: "https://flagcdn.com/w80/ee.png",
  },
  {
    id: "netherlands",
    name: "Hollanda",
    flag: "🇳🇱",
    tag: "YÜKSEK YAŞAM",
    img: "https://flagcdn.com/w80/nl.png",
  },
  {
    id: "canada",
    name: "Kanada",
    flag: "🇨🇦",
    tag: "HIZLI OTURUM",
    img: "https://flagcdn.com/w80/ca.png",
  },
  {
    id: "uae",
    name: "B.A.E",
    flag: "🇦🇪",
    tag: "VERGİSİZ",
    img: "https://flagcdn.com/w80/ae.png",
  },
];

const budgets = [
  { id: "low", label: "₺0 – ₺50.000", desc: "Başlangıç seviyesi" },
  { id: "medium", label: "₺50.000 – ₺200.000", desc: "Orta seviye" },
  { id: "high", label: "₺200.000 – ₺500.000", desc: "Premium" },
  { id: "enterprise", label: "₺500.000+", desc: "Kurumsal yatırım" },
];

const experiences = [
  { id: "none", label: "Hiç deneyimim yok", emoji: "🌱" },
  { id: "basic", label: "Temel araştırma yaptım", emoji: "📖" },
  { id: "applied", label: "Daha önce başvurdum", emoji: "📋" },
  { id: "expert", label: "Vize almış biri varım", emoji: "✈️" },
];

// ── Logo bileşeni ──────────────────────────────────────────────
function Logo({ white = false }: { white?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-9 h-9 rounded-lg flex items-center justify-center ${
          white
            ? "bg-white/20 backdrop-blur-sm"
            : "bg-orange-500 shadow-md shadow-orange-200"
        }`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L2 7L12 12L22 7L12 2Z"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 17L12 22L22 17"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 12L12 17L22 12"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span
        className={`font-semibold text-base ${white ? "text-white" : "text-gray-900"}`}
      >
        Hangi Vize Asistan
      </span>
    </div>
  );
}

// ── Ana bileşen ────────────────────────────────────────────────
export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const TOTAL_STEPS = 6;

  const [data, setData] = useState<OnboardingData>({
    purpose: [],
    timeline: "",
    countries: [],
    budget: "",
    experience: "",
  });

  const panel = panelConfig[step - 1];

  const toggleArray = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  const canNext = () => {
    if (step === 1) return true;
    if (step === 2) return data.purpose.length > 0;
    if (step === 3) return data.timeline !== "";
    if (step === 4) return data.countries.length > 0;
    if (step === 5) return data.budget !== "";
    if (step === 6) return data.experience !== "";
    return true;
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) setStep(step + 1);
    else router.push("/result");
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else router.push("/login");
  };

  // ── Adım içerikleri ──────────────────────────────────────────
  const renderStep = () => {
    switch (step) {
      // ── Adım 1: Hoş Geldiniz ────────────────────────────────
      case 1:
        return (
          <div className="flex flex-col items-center text-center py-6">
            <div className="w-24 h-24 bg-orange-100 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
              <span className="text-5xl">👋</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Hangi Vize Asistan&apos;a Hoş Geldiniz!
            </h2>
            <p className="text-sm md:text-base text-gray-500 max-w-md leading-relaxed mb-10">
              Hayalinizdeki ülkeye geçişinizi kolaylaştırmak için buradayız.
              Size özel vize ve göç yolharitanızı oluşturmak için birkaç soru
              soracağız.
            </p>
            <div className="grid grid-cols-3 gap-4 w-full max-w-md">
              {[
                { emoji: "🎯", text: "Kişiselleştirilmiş öneriler" },
                { emoji: "⚡", text: "Hızlı başvuru rehberi" },
                { emoji: "🔒", text: "Güvenli & gizli" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="bg-gray-50 rounded-xl p-4 flex flex-col items-center gap-2.5 hover:bg-gray-100 transition-colors"
                >
                  <span className="text-3xl">{item.emoji}</span>
                  <span className="text-xs text-gray-600 text-center font-medium leading-tight">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      // ── Adım 2: Taşınma Amacı ────────────────────────────────
      case 2:
        return (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Taşınma Amacınız Nedir?
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              Size en uygun vize türünü ve başvuru sürecini belirlememize
              yardımcı olun.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {purposes.map((p) => {
                const selected = data.purpose.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() =>
                      setData((d) => ({
                        ...d,
                        purpose: toggleArray(d.purpose, p.id),
                      }))
                    }
                    className={`relative flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all duration-200 ${
                      selected
                        ? "border-orange-500 bg-orange-50 shadow-md shadow-orange-100"
                        : "border-gray-200 bg-white hover:border-orange-300 hover:bg-orange-50/50"
                    }`}
                  >
                    {selected && (
                      <div className="absolute top-3 right-3 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center shadow-sm">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    )}
                    <span className="text-5xl">{p.emoji}</span>
                    <span className="text-sm font-semibold text-gray-800 text-center leading-tight">
                      {p.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );

      // ── Adım 3: Zaman Planı ──────────────────────────────────
      case 3:
        return (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Ne Zaman Taşınmayı Planlıyorsunuz?
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              Zaman diliminize göre en uygun başvuru stratejisini oluşturalım.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {timelines.map((t) => {
                const selected = data.timeline === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setData((d) => ({ ...d, timeline: t.id }))}
                    className={`relative flex flex-col gap-2 p-6 rounded-2xl border-2 text-left transition-all duration-200 ${
                      selected
                        ? "border-orange-500 bg-orange-50 shadow-md shadow-orange-100"
                        : "border-gray-200 bg-white hover:border-orange-300 hover:bg-orange-50/30"
                    }`}
                  >
                    {selected && (
                      <div className="absolute top-4 right-4 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center shadow-sm">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    )}
                    <span className="text-lg font-bold text-gray-900">
                      {t.label}
                    </span>
                    <span className="text-sm text-gray-500">{t.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );

      // ── Adım 4: Ülke Tercihleri ──────────────────────────────
      case 4:
        return (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Hangi Ülkeleri Hayal Ediyorsunuz?
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              İlginizi çeken birden fazla ülkeyi seçebilirsiniz.{" "}
              <span className="text-orange-500 font-medium">
                Size bu ülkelere özel fırsatları sunacağız.
              </span>
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {countries.map((c) => {
                const selected = data.countries.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() =>
                      setData((d) => ({
                        ...d,
                        countries: toggleArray(d.countries, c.id),
                      }))
                    }
                    className={`relative flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all duration-200 overflow-hidden ${
                      selected
                        ? "border-orange-500 bg-orange-50 shadow-md shadow-orange-100"
                        : "border-gray-200 bg-white hover:border-orange-300 hover:bg-orange-50/30"
                    }`}
                  >
                    {selected && (
                      <div className="absolute top-3 right-3 w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center z-10 shadow-md">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    )}
                    {/* Bayrak görseli - daha büyük */}
                    <div className="w-full h-24 sm:h-28 rounded-xl overflow-hidden shadow-sm border border-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.img}
                        alt={c.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm font-bold text-gray-900">
                      {c.name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-3 py-1 rounded-full ${
                        selected
                          ? "bg-orange-500 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {c.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );

      // ── Adım 5: Bütçe ────────────────────────────────────────
      case 5:
        return (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Göç Bütçeniz Nedir?
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              Vize ücretleri, danışmanlık ve yaşam masraflarını kapsayan toplam
              bütçenizi belirtin.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {budgets.map((b) => {
                const selected = data.budget === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setData((d) => ({ ...d, budget: b.id }))}
                    className={`relative flex flex-col gap-2 p-6 rounded-2xl border-2 text-left transition-all duration-200 ${
                      selected
                        ? "border-orange-500 bg-orange-50 shadow-md shadow-orange-100"
                        : "border-gray-200 bg-white hover:border-orange-300 hover:bg-orange-50/30"
                    }`}
                  >
                    {selected && (
                      <div className="absolute top-4 right-4 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center shadow-sm">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    )}
                    <span className="text-lg font-bold text-gray-900">
                      {b.label}
                    </span>
                    <span className="text-sm text-gray-500">{b.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );

      // ── Adım 6: Deneyim & Tamamla ────────────────────────────
      case 6:
        return (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Vize Deneyiminiz Var Mı?
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              Önceki deneyiminize göre size en uygun rehberliği sunacağız.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {experiences.map((ex) => {
                const selected = data.experience === ex.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() =>
                      setData((d) => ({ ...d, experience: ex.id }))
                    }
                    className={`relative flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                      selected
                        ? "border-orange-500 bg-orange-50 shadow-md shadow-orange-100"
                        : "border-gray-200 bg-white hover:border-orange-300 hover:bg-orange-50/30"
                    }`}
                  >
                    {selected && (
                      <div className="absolute top-4 right-4 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center shadow-sm">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    )}
                    <span className="text-4xl">{ex.emoji}</span>
                    <span className="text-sm font-semibold text-gray-800 leading-tight">
                      {ex.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {/* Özet kartı */}
            {data.purpose.length > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <p className="text-xs font-semibold text-orange-700 mb-2">
                  📋 Profiliniz Hazır
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {data.purpose.map((p) => (
                    <span
                      key={p}
                      className="text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full"
                    >
                      {purposes.find((x) => x.id === p)?.label}
                    </span>
                  ))}
                  {data.countries.map((c) => (
                    <span
                      key={c}
                      className="text-xs bg-white border border-orange-300 text-orange-700 px-2 py-0.5 rounded-full"
                    >
                      {countries.find((x) => x.id === c)?.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  // ── Render ──────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex">
      {/* ── Sol Panel ─────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[42%] relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url('${panel.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/92 via-orange-500/88 to-orange-700/92" />

        <div className="relative z-10 flex flex-col justify-between p-10 w-full">
          <Logo white />

          <div className="mb-8">
            <h2 className="text-white text-3xl font-bold leading-snug mb-3">
              {panel.title}
            </h2>
            <p className="text-white/80 text-sm leading-relaxed">
              {panel.subtitle}
            </p>

            {/* Adım progress bar (sol alt) */}
            <div className="flex gap-2 mt-8">
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i < step ? "bg-white" : "bg-white/30"
                  } ${i === step - 1 ? "w-8" : "w-4"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Sağ Panel ─────────────────────────────────────── */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Üst çubuk */}
        <div className="flex items-center justify-between px-8 pt-7 pb-0">
          {/* Mobil logo */}
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="hidden lg:block" />

          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-gray-400">
              Adım{" "}
              <span className="text-gray-700 font-bold">{step}</span> /{" "}
              {TOTAL_STEPS}
            </span>
            <button
              type="button"
              onClick={() => router.push("/login")}
              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-300 transition-all"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Progress bar (üst) */}
        <div className="px-8 pt-4 pb-0">
          <div className="flex gap-1.5">
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                  i < step ? "bg-orange-500" : "bg-gray-100"
                }`}
              />
            ))}
          </div>
        </div>

        {/* İçerik */}
        <div className="flex-1 flex flex-col justify-between px-6 md:px-10 lg:px-12 py-8">
          <div className="flex-1 max-w-3xl mx-auto w-full">{renderStep()}</div>

          {/* Alt butonlar */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-6">
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 font-medium transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16l-4-4m0 0l4-4m-4 4h18"
                />
              </svg>
              Geri
            </button>

            {/* Orta footer (sadece büyük ekranda) */}
            <div className="hidden md:flex items-center gap-4 text-xs text-gray-300">
              <span className="hover:text-gray-500 cursor-pointer transition-colors">
                Kullanım Koşulları
              </span>
              <span>•</span>
              <span className="hover:text-gray-500 cursor-pointer transition-colors">
                Gizlilik Politikası
              </span>
              <span>•</span>
              <span className="hover:text-gray-500 cursor-pointer transition-colors">
                Destek
              </span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canNext()}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${
                canNext()
                  ? "bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              {step === TOTAL_STEPS ? "Tamamla" : "Devam Et"}
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
