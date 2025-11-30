"use client";

import { useState, useEffect } from "react";
import { Gift, Sparkles, Smartphone, Gamepad2, Coins, Timer, CheckCircle2, CreditCard, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import SpinWheel from "./components/SpinWheel";

declare global {
  interface Window {
    fbq?: (action: string, event: string) => void;
  }
}

export default function JokeryChristmasLanding() {
  const [showWinPopup, setShowWinPopup] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutos em segundos
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (showWinPopup && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showWinPopup, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleClaimBonus = () => {
    // Dispara evento Meta de conversão
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'ClickToAffiliate');
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0033] via-[#2d0052] to-[#0a0015] text-white overflow-x-hidden">
      {/* Efeitos de neve animados */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-2 h-2 bg-white rounded-full animate-[fall_8s_linear_infinite]" />
        <div className="absolute top-0 left-1/2 w-3 h-3 bg-white/80 rounded-full animate-[fall_10s_linear_infinite_2s]" />
        <div className="absolute top-0 left-3/4 w-2 h-2 bg-white/60 rounded-full animate-[fall_12s_linear_infinite_4s]" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          {/* Logo/Brand */}
          <div className="mb-6 flex justify-center items-center gap-3">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#9d4edd] to-[#00ff88] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(157,78,221,0.6)]">
              <Gift className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#9d4edd] via-[#00ff88] to-[#9d4edd]">
              JOKERY
            </h1>
          </div>

          {/* Headline Principal */}
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black mb-4 leading-tight">
            <span className="text-[#00ff88] drop-shadow-[0_0_20px_rgba(0,255,136,0.8)]">
              🎄 O NATAL LOUCO
            </span>
            <br />
            <span className="text-white">DO JOKER!</span>
          </h2>

          <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#9d4edd] mb-3 drop-shadow-[0_0_15px_rgba(157,78,221,0.6)]">
            RODA GRÁTIS e GANHA:
          </p>

          {/* Prémios em Destaque */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="bg-gradient-to-r from-[#9d4edd]/20 to-[#00ff88]/20 border-2 border-[#00ff88] rounded-2xl px-6 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Smartphone className="w-6 h-6 text-[#00ff88]" />
                <span className="font-black text-lg sm:text-xl">iPHONE 17 PRO</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-[#9d4edd]/20 to-[#00ff88]/20 border-2 border-[#9d4edd] rounded-2xl px-6 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Gamepad2 className="w-6 h-6 text-[#9d4edd]" />
                <span className="font-black text-lg sm:text-xl">PLAYSTATION 5</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-[#00ff88]/20 to-[#9d4edd]/20 border-2 border-[#00ff88] rounded-2xl px-6 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Coins className="w-6 h-6 text-[#00ff88]" />
                <span className="font-black text-lg sm:text-xl">ATÉ 100 RODADAS GRÁTIS</span>
              </div>
            </div>
          </div>

          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            <Sparkles className="inline w-5 h-5 text-[#00ff88] mr-2" />
            Roda a <span className="font-black text-[#00ff88]">ROLETA DA SORTE</span> AGORA e descobre o teu presente de Natal!
            <Sparkles className="inline w-5 h-5 text-[#00ff88] ml-2" />
          </p>

          {/* Badge de Urgência */}
          <div className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-2 rounded-full font-bold text-sm sm:text-base mb-8 animate-pulse">
            <Timer className="w-5 h-5" />
            OFERTA LIMITADA - SÓ HOJE!
          </div>
        </div>
      </section>

      {/* Roleta Section */}
      <section className="relative z-10 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <SpinWheel />
        </div>
      </section>

      {/* Como Funciona Section */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-black text-center mb-12">
            <span className="text-[#00ff88]">🎁 COMO DESEMBRULHAR</span>
            <br />
            <span className="text-white">O TEU PRESENTE?</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Passo 1 */}
            <div className="bg-gradient-to-br from-[#9d4edd]/10 to-[#00ff88]/10 border-2 border-[#9d4edd] rounded-3xl p-8 text-center backdrop-blur-sm hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#9d4edd] rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(157,78,221,0.6)]">
                <span className="text-3xl font-black">1</span>
              </div>
              <h4 className="text-xl font-black mb-3 text-[#00ff88]">REGISTA-TE</h4>
              <p className="text-white/80">
                Cria a tua conta no <span className="font-bold text-white">Jokery</span> em menos de 1 minuto!
              </p>
            </div>

            {/* Passo 2 */}
            <div className="bg-gradient-to-br from-[#00ff88]/10 to-[#9d4edd]/10 border-2 border-[#00ff88] rounded-3xl p-8 text-center backdrop-blur-sm hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#00ff88] rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(0,255,136,0.6)]">
                <span className="text-3xl font-black text-[#1a0033]">2</span>
              </div>
              <h4 className="text-xl font-black mb-3 text-[#9d4edd]">DEPOSITA</h4>
              <p className="text-white/80 mb-3">
                Faz o teu <span className="font-bold text-white">depósito mínimo</span> de forma rápida e segura:
              </p>
              <div className="flex justify-center gap-3">
                <div className="bg-white/10 px-4 py-2 rounded-lg border border-white/20">
                  <CreditCard className="w-5 h-5 text-[#00ff88] inline mr-2" />
                  <span className="font-bold text-sm">MB WAY</span>
                </div>
                <div className="bg-white/10 px-4 py-2 rounded-lg border border-white/20">
                  <CreditCard className="w-5 h-5 text-[#9d4edd] inline mr-2" />
                  <span className="font-bold text-sm">Multibanco</span>
                </div>
              </div>
            </div>

            {/* Passo 3 */}
            <div className="bg-gradient-to-br from-[#9d4edd]/10 to-[#00ff88]/10 border-2 border-[#9d4edd] rounded-3xl p-8 text-center backdrop-blur-sm hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-gradient-to-br from-[#9d4edd] to-[#00ff88] rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(157,78,221,0.8)]">
                <span className="text-3xl font-black">3</span>
              </div>
              <h4 className="text-xl font-black mb-3 text-[#00ff88]">GANHA!</h4>
              <p className="text-white/80">
                Ativa o teu <span className="font-bold text-white">prémio</span> e começa a jogar com o <span className="font-bold text-[#00ff88]">DOBRO DO DINHEIRO</span>!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#9d4edd]/20 to-[#00ff88]/20 border-y-4 border-[#00ff88]">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl sm:text-5xl font-black mb-6">
            <span className="text-[#00ff88]">NÃO PERCAS ESTA OPORTUNIDADE!</span>
          </h3>
          <p className="text-xl sm:text-2xl mb-8 text-white/90">
            Roda GRÁTIS, ganha prémios INCRÍVEIS e <span className="font-black text-[#00ff88]">DOBRA O TEU DINHEIRO</span>!
          </p>
          <a
            href="https://94partners-stat.com/click/691f3fea6bcc6374f3086483/10821/22040/subaccount"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClaimBonus}
            className="inline-flex items-center bg-gradient-to-r from-[#00ff88] to-[#00cc6a] hover:from-[#00cc6a] hover:to-[#00ff88] text-[#1a0033] font-black text-xl sm:text-2xl px-12 py-8 rounded-2xl shadow-[0_0_40px_rgba(0,255,136,0.8)] hover:shadow-[0_0_60px_rgba(0,255,136,1)] transition-all hover:scale-105"
          >
            <Zap className="w-8 h-8 mr-3" />
            RESGATAR O MEU BÓNUS AGORA
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 text-center text-white/60 text-sm">
        <p className="mb-2">
          <span className="font-bold text-white">Jogo Responsável</span> | +18 | Jogue com moderação
        </p>
        <p className="text-xs">
          Os prémios estão sujeitos aos termos e condições. O depósito mínimo é obrigatório para ativar o bónus.
        </p>
      </footer>
    </div>
  );
}
