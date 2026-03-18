"use client";

import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

const assistants = [
  {
    id: "digital-nomad",
    emoji: "🌍",
    emojiAlt: "globe",
    title: "Digital Nomad",
    desc: "Uzaktan çalışanlar ve dijital göçebeler için özel vize rotaları ve başvuru desteği.",
    href: "/ai-voice/startup",
  },
  {
    id: "investor",
    emoji: "💰",
    emojiAlt: "money",
    title: "Investor",
    desc: "Altın vize ve yatırım yoluyla oturum izni süreçlerinde uzman danışmanlık.",
    href: "/ai-voice/startup",
  },
  {
    id: "student",
    emoji: "🎓",
    emojiAlt: "graduation",
    title: "Student",
    desc: "Lisans, yüksek lisans ve dil okulu vize başvuruları için adım adım rehberlik.",
    href: "/ai-voice/startup",
  },
  {
    id: "entrepreneur",
    emoji: "🚀",
    emojiAlt: "rocket",
    title: "Entrepreneur",
    desc: "Şirket kurma ve girişimci vizeleriyle ilgili tüm gereksinimler ve dokümantasyon.",
    href: "/ai-voice/startup",
  },
  {
    id: "startup",
    emoji: "💡",
    emojiAlt: "bulb",
    title: "Startup",
    desc: "Yenilikçi projeler için Startup Visa programları ve finansman rotaları.",
    href: "/ai-voice/startup",
  },
  {
    id: "passive-income",
    emoji: "📈",
    emojiAlt: "chart",
    title: "Passive Income",
    desc: "Kira, temettü veya emeklilik geliriyle oturum almak isteyenler için D7 ve benzerleri.",
    href: "/ai-voice/startup",
  },
];

export default function AIVoicePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col">
        <div className="max-w-5xl mx-auto w-full px-5 md:px-8 pt-10 pb-0 flex flex-col gap-10">

          {/* ── Başlık ── */}
          <div className="flex flex-col items-center text-center gap-3">
            <h1 className="text-2xl md:text-[2rem] font-extrabold text-gray-900 leading-tight">
              Hangi vize asistanı ile{" "}
              <span className="text-orange-500">konuşmak istersin?</span>
            </h1>
            <p className="text-sm text-gray-500 max-w-md leading-relaxed">
              İhtiyacın olan vize türünü seç, yapay zeka destekli asistanı ile
              sürecini hemen planlamaya başla.
            </p>
          </div>

          {/* ── Asistan Kartları ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {assistants.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-4 hover:shadow-md hover:border-orange-200 transition-all duration-200"
              >
                {/* Emoji */}
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-3xl">
                  {item.emoji}
                </div>

                {/* Başlık + Açıklama */}
                <div className="flex flex-col gap-1.5 flex-1">
                  <h3 className="text-base font-extrabold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* CTA Butonu */}
                <button
                  onClick={() => router.push(item.href)}
                  className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white text-sm font-bold py-2.5 rounded-xl shadow-sm shadow-orange-200 hover:shadow-md hover:shadow-orange-200 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                >
                  {/* Mikrofon ikonu */}
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 1a4 4 0 014 4v6a4 4 0 01-8 0V5a4 4 0 014-4z" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M5 10a1 1 0 012 0 5 5 0 0010 0 1 1 0 112 0 7 7 0 01-6 6.93V19h2a1 1 0 110 2H9a1 1 0 110-2h2v-2.07A7 7 0 015 10z" />
                  </svg>
                  Konuşmaya Başla
                </button>
              </div>
            ))}
          </div>

          {/* ── Koyu CTA Banner ── */}
          <div className="bg-gray-900 rounded-2xl px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-white font-extrabold text-base md:text-lg leading-snug">
                Hangi vizeni seçeceğinden emin değil misin?
              </h2>
              <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                Kısa testimizi çözerek profilin için en uygun vize türünü saniyeler
                içinde belirleyebilirsin.
              </p>
            </div>
            <button
              onClick={() => router.push("/onboarding")}
              className="flex-shrink-0 bg-white hover:bg-gray-100 text-gray-900 font-bold text-sm px-6 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-md whitespace-nowrap"
            >
              Vize Uygunluk Testini Çöz
            </button>
          </div>
        </div>

        {/* ── Footer ── */}
        <footer className="mt-10 border-t border-gray-200 bg-white">
          <div className="max-w-5xl mx-auto px-5 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-400">
              © 2023 Hangi Vize Asistanı. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-5 text-xs text-gray-400">
              {["Gizlilik Politikası", "Kullanım Şartları", "Bize Ulaşın"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-gray-700 transition-colors"
                >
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
