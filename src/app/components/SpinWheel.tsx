'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Gift, Smartphone, Gamepad2, Coins, Sparkles, RotateCcw, Star } from 'lucide-react';

const prizes = [
  { 
    id: 1, 
    name: 'DOBRA O TEU\nDEPÓSITO\n+100 RODADAS', 
    color: '#FFD700', 
    textColor: '#000',
    isMain: true 
  },
  { 
    id: 2, 
    name: 'TENTA\nNOVO', 
    color: '#10B981', 
    textColor: '#FFF' 
  },
  { 
    id: 3, 
    name: 'DOBRA DEPÓSITO\n+100 RODADAS', 
    color: '#8B5CF6', 
    textColor: '#FFF' 
  },
  { 
    id: 4, 
    name: 'IPHONE\n17 PRO', 
    color: '#EF4444', 
    textColor: '#FFF' 
  },
  { 
    id: 5, 
    name: '25€\nGRÁTIS', 
    color: '#F59E0B', 
    textColor: '#000' 
  },
  { 
    id: 6, 
    name: 'PLAYSTATION\n5', 
    color: '#06B6D4', 
    textColor: '#FFF' 
  },
  { 
    id: 7, 
    name: '50€\nBÓNUS', 
    color: '#EC4899', 
    textColor: '#FFF' 
  },
  { 
    id: 8, 
    name: '10\nRODADAS', 
    color: '#6366F1', 
    textColor: '#FFF' 
  },
];

export default function SpinWheel() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [showPrize, setShowPrize] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600);
  const [hasSpun, setHasSpun] = useState(false);

  useEffect(() => {
    const spunStatus = localStorage.getItem('jokery_has_spun');
    if (spunStatus === 'true') {
      setHasSpun(true);
    }
  }, []);

  const spinWheel = () => {
    if (hasSpun || isSpinning) return;

    setIsSpinning(true);
    
    const targetRotation = 3600 + (360 - 22.5);
    
    setRotation(targetRotation);

    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'SpinWheel');
    }

    setTimeout(() => {
      setIsSpinning(false);
      setShowPrize(true);
      startTimer();
      
      setHasSpun(true);
      localStorage.setItem('jokery_has_spun', 'true');
    }, 5000);
  };

  const startTimer = () => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleClaimClick = () => {
    try {
      if (typeof window !== 'undefined' && (window as any).fbq) {
        (window as any).fbq('track', 'ClickToAffiliate');
      }
    } catch (error) {
      console.error('Erro ao disparar evento Meta Pixel:', error);
    }
  };

  // Renderizar a roleta com SVG inline
  const renderWheel = () => {
    const segments = 8;
    const anglePerSegment = 360 / segments;
    const radius = 140;
    const centerX = 150;
    const centerY = 150;

    return (
      <svg 
        viewBox="0 0 300 300" 
        className="w-full h-full drop-shadow-2xl"
        style={{ filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))' }}
      >
        {/* Círculo de fundo */}
        <circle cx={centerX} cy={centerY} r={radius + 5} fill="#1a1a2e" />
        
        {/* Segmentos da roleta */}
        {prizes.map((prize, index) => {
          const startAngle = (index * anglePerSegment - 90) * (Math.PI / 180);
          const endAngle = ((index + 1) * anglePerSegment - 90) * (Math.PI / 180);
          
          const x1 = centerX + radius * Math.cos(startAngle);
          const y1 = centerY + radius * Math.sin(startAngle);
          const x2 = centerX + radius * Math.cos(endAngle);
          const y2 = centerY + radius * Math.sin(endAngle);

          const midAngle = startAngle + (endAngle - startAngle) / 2;
          const textRadius = radius * 0.65;
          const textX = centerX + textRadius * Math.cos(midAngle);
          const textY = centerY + textRadius * Math.sin(midAngle);

          const pathData = `
            M ${centerX} ${centerY}
            L ${x1} ${y1}
            A ${radius} ${radius} 0 0 1 ${x2} ${y2}
            Z
          `;

          return (
            <g key={prize.id}>
              {/* Segmento */}
              <path
                d={pathData}
                fill={prize.color}
                stroke="#fff"
                strokeWidth="2"
                style={{
                  filter: prize.isMain ? 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.8))' : 'none'
                }}
              />
              
              {/* Texto do prêmio - HORIZONTAL e LEGÍVEL */}
              <text
                x={textX}
                y={textY}
                fill={prize.textColor}
                fontSize={prize.isMain ? "11" : "10"}
                fontWeight="bold"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                  fontFamily: 'Arial, sans-serif',
                  letterSpacing: '0.5px'
                }}
              >
                {prize.name.split('\n').map((line, i) => (
                  <tspan
                    key={i}
                    x={textX}
                    dy={i === 0 ? 0 : 12}
                    fontSize={prize.isMain && i === 0 ? "10" : prize.isMain ? "9" : "10"}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}

        {/* Círculo central */}
        <circle 
          cx={centerX} 
          cy={centerY} 
          r="25" 
          fill="url(#goldGradient)" 
          stroke="#fff" 
          strokeWidth="3"
        />
        
        {/* Texto central */}
        <text
          x={centerX}
          y={centerY}
          fill="#000"
          fontSize="14"
          fontWeight="bold"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          GIRA
        </text>

        {/* Gradiente dourado */}
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#FFA500" />
            <stop offset="100%" stopColor="#FFD700" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-8 px-4">
      {/* Indicador de posição (seta) */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
        <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-yellow-400 drop-shadow-lg" />
      </div>

      {/* Roleta SVG Customizada */}
      <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-square">
        <div 
          className="w-full h-full transition-transform duration-[5000ms] ease-out"
          style={{ 
            transform: `rotate(${rotation}deg)`,
            transformOrigin: 'center center'
          }}
        >
          {renderWheel()}
        </div>
      </div>

      {/* Botão de Girar */}
      <button
        onClick={spinWheel}
        disabled={isSpinning || hasSpun}
        className="mt-8 px-8 py-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-white text-xl font-bold rounded-full shadow-2xl hover:shadow-yellow-500/50 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed animate-pulse"
      >
        {hasSpun ? '✅ JÁ RODASTE!' : isSpinning ? '🎰 A GIRAR...' : '🎁 RODAR GRÁTIS AGORA!'}
      </button>

      {/* Pop-up de Vitória */}
      <Dialog open={showPrize} onOpenChange={setShowPrize}>
        <DialogContent className="max-w-[90vw] sm:max-w-sm bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 border-4 border-yellow-400 text-white p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl font-bold text-yellow-400 drop-shadow-lg text-center">
              🎉 PARABÉNS! 🎉
            </DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <div className="bg-yellow-400 rounded-full p-3 animate-bounce">
                <Gift className="w-8 h-8 sm:w-10 sm:h-10 text-purple-900" />
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border-2 border-yellow-400">
              <p className="text-xs text-yellow-300 mb-1">GANHASTE:</p>
              <p className="text-lg sm:text-xl font-bold text-white leading-tight">
                DOBRA O TEU DEPÓSITO<br />
                <span className="text-yellow-400">+ 100 RODADAS GRÁTIS</span>
              </p>
            </div>

            <div className="bg-red-600 rounded-lg p-2 animate-pulse">
              <p className="text-xs mb-1">⏰ Oferta expira em:</p>
              <p className="text-2xl font-bold">{formatTime(timeLeft)}</p>
            </div>

            <div className="bg-white/5 rounded-lg p-2 text-xs text-gray-300">
              <p className="mb-1">
                <span className="text-yellow-400 font-bold">✓</span> Regista-te AGORA
              </p>
              <p>
                <span className="text-yellow-400 font-bold">✓</span> Faz o teu primeiro depósito (mínimo 10€)
              </p>
            </div>

            <a
              href="https://94partners-stat.com/click/691f3fea6bcc6374f3086483/10821/22040/subaccount"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClaimClick}
              className="block w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-base sm:text-lg font-bold rounded-lg shadow-2xl hover:shadow-green-500/50 hover:scale-105 transition-all duration-300 animate-pulse text-center"
            >
              💰 RESGATAR O MEU BÓNUS AGORA
            </a>

            <div className="flex justify-center gap-3 pt-1">
              <div className="bg-white/10 rounded px-2 py-1 text-xs">
                <span className="text-green-400">✓</span> MB WAY
              </div>
              <div className="bg-white/10 rounded px-2 py-1 text-xs">
                <span className="text-green-400">✓</span> Multibanco
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
