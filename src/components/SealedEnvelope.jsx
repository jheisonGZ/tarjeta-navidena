import React, { useEffect, useRef, useState } from 'react';
import { CARD_CONTENT } from '../config/cardContent.js';

export default function SealedEnvelope({
  stage,
  imageSrc,
  imageFailed,
  onImageError,
  onOpen
}) {
  const isOpening = stage === 'opening';
  const tiltRef = useRef(null);
  const sheenRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  // Baja la solapa por detrás de la tarjeta justo al pasar la vertical (~90°)
  const [flapBehindCard, setFlapBehindCard] = useState(false);
  // Desvanece suavemente el sobre al final antes de pasar a la vista abierta
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!isOpening) {
      setFlapBehindCard(false);
      setExiting(false);
      return undefined;
    }

    const flapLayerTimer = window.setTimeout(() => {
      setFlapBehindCard(true);
    }, 360);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1260);

    return () => {
      window.clearTimeout(flapLayerTimer);
      window.clearTimeout(exitTimer);
    };
  }, [isOpening]);

  // Parallax 3D en tiempo real sobre el sobre (sin re-renders de React)
  const handlePointerMove = (e) => {
    if (isOpening || !tiltRef.current) return;
    const rect = tiltRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14; // -7deg a +7deg
    const rotateX = (0.5 - py) * 11; // -5.5deg a +5.5deg

    tiltRef.current.style.setProperty('--env-rx', `${rotateX.toFixed(2)}deg`);
    tiltRef.current.style.setProperty('--env-ry', `${rotateY.toFixed(2)}deg`);
    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255, 236, 190, 0.22) 0%, rgba(255, 224, 150, 0.06) 35%, transparent 65%)`;
      sheenRef.current.style.opacity = '1';
    }
  };

  const handlePointerEnter = () => {
    if (!isOpening) setIsHovering(true);
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
    if (tiltRef.current) {
      tiltRef.current.style.setProperty('--env-rx', '0deg');
      tiltRef.current.style.setProperty('--env-ry', '0deg');
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      className={`w-full flex flex-col items-center text-center envelope-scene ${
        exiting ? 'envelope-scene-exit' : ''
      }`}
    >
      <div
        className={`mb-9 sm:mb-11 space-y-2 transition-all duration-500 ${
          isOpening ? 'opacity-0 -translate-y-7 scale-95 pointer-events-none' : 'opacity-100 translate-y-0 scale-100'
        }`}
      >
        <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-[#d6b36a]/85">
          Una postal especial para ti
        </p>
        <h1
          className="text-5xl sm:text-6xl text-[#f7ebd4] font-normal tracking-wide drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
          style={{ fontFamily: "'Great Vibes', Georgia, serif" }}
        >
          Feliz Navidad
        </h1>
      </div>

      {/* Flotación suave + inclinación 3D reactiva */}
      <div
        onClick={onOpen}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen()}
        aria-label="Abrir sobre navideño"
        className={`relative w-full max-w-[335px] sm:max-w-[430px] aspect-[1.46/1] cursor-pointer select-none group ${
          stage === 'sealed' ? 'animate-breathe' : ''
        }`}
      >
        {/* Sombra de contacto realista bajo el sobre */}
        <div
          className={`absolute -bottom-7 inset-x-5 h-12 bg-black/75 blur-2xl rounded-full pointer-events-none transition-all duration-700 ${
            isOpening
              ? 'opacity-45 scale-x-105 translate-y-3'
              : 'animate-shadow-breathe opacity-100'
          }`}
        />

        {/* Cuerpo inclinable en 3D */}
        <div
          ref={tiltRef}
          className={`relative w-full h-full ${
            isOpening
              ? 'envelope-tilt-opening'
              : `envelope-tilt ${!isHovering ? 'envelope-tilt-idle' : ''}`
          }`}
        >
          {/* Halo de luz cálida que brota desde el interior al abrir */}
          <div
            className={`envelope-inner-glow pointer-events-none absolute -top-6 inset-x-2 h-[75%] rounded-full blur-2xl ${
              isOpening ? 'envelope-inner-glow-active' : ''
            }`}
            style={{
              zIndex: 3,
              background:
                'radial-gradient(ellipse at 50% 70%, rgba(255, 224, 150, 0.55) 0%, rgba(214, 162, 74, 0.25) 45%, transparent 75%)'
            }}
          />

          {/* 1. Cuerpo trasero e interior metálico champán */}
          <div
            className="absolute inset-0 z-0 rounded-[7px] shadow-[0_28px_65px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(248,224,160,0.2)] border border-[#d6b36a]/30 overflow-hidden"
            style={{
              background:
                'linear-gradient(145deg, #24180d 0%, #583f23 48%, #1e130a 100%)'
            }}
          >
            <div className="absolute inset-0 paper-grain opacity-65 pointer-events-none" />
          </div>

          {/* 2. Solapa superior 3D de doble cara */}
          <div
            className={`envelope-flap absolute top-0 left-0 right-0 h-[58%] pointer-events-none ${
              isOpening ? 'envelope-flap-open' : ''
            }`}
            style={{ zIndex: flapBehindCard ? 4 : 30 }}
          >
            {/* Cara exterior (visible cerrada) */}
            <div className="envelope-flap-face">
              <svg
                viewBox="0 0 430 168"
                preserveAspectRatio="none"
                className="w-full h-full drop-shadow-[0_14px_20px_rgba(0,0,0,0.52)]"
              >
                <defs>
                  <linearGradient id="topFlapFront" x1="0" y1="0" x2="0.2" y2="1">
                    <stop offset="0%" stopColor="#861e2d" />
                    <stop offset="55%" stopColor="#6a1521" />
                    <stop offset="100%" stopColor="#4c0d16" />
                  </linearGradient>
                  <linearGradient id="flapTrim" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(227,196,130,0.18)" />
                    <stop offset="50%" stopColor="rgba(248,226,170,0.55)" />
                    <stop offset="100%" stopColor="rgba(227,196,130,0.18)" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,7 Q0,0 7,0 L423,0 Q430,0 430,7 L215,164 Z"
                  fill="url(#topFlapFront)"
                />
                <polyline
                  points="5,2 215,161 425,2"
                  fill="none"
                  stroke="url(#flapTrim)"
                  strokeWidth="1.25"
                />
              </svg>
            </div>

            {/* Cara interior champán (visible al voltearse) */}
            <div className="envelope-flap-face envelope-flap-back">
              <svg
                viewBox="0 0 430 168"
                preserveAspectRatio="none"
                className="w-full h-full drop-shadow-[0_-10px_18px_rgba(0,0,0,0.48)]"
              >
                <defs>
                  <linearGradient id="topFlapBack" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2e2013" />
                    <stop offset="50%" stopColor="#694b2b" />
                    <stop offset="100%" stopColor="#8b6639" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,7 Q0,0 7,0 L423,0 Q430,0 430,7 L215,164 Z"
                  fill="url(#topFlapBack)"
                />
                <polyline
                  points="6,2 215,159 424,2"
                  fill="none"
                  stroke="rgba(248, 224, 165, 0.48)"
                  strokeWidth="1.2"
                />
              </svg>
            </div>
          </div>

          {/* 3. Tarjeta postal completamente oculta dentro del sobre hasta que abre la solapa */}
          <div
            className={`envelope-card absolute left-5 right-5 top-5 bottom-5 rounded-[7px] bg-[#14100d] border border-[#e8cc8c]/65 overflow-hidden ${
              isOpening ? 'envelope-card-rising' : ''
            }`}
            style={{ zIndex: 10 }}
          >
            {!imageFailed ? (
              <img
                src={imageSrc}
                alt="Tarjeta navideña dentro del sobre"
                onError={onImageError}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#f5ecd9]" />
            )}

            {/* Destello diagonal metálico al emerger del sobre */}
            {isOpening && (
              <div
                className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                style={{ animation: 'lightSweep 1.1s 0.72s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
              />
            )}
          </div>

          {/* 4. Bolsillo frontal del sobre con sombras de pliegue y brillo dinámico */}
          <div
            className="absolute inset-0 rounded-[7px] overflow-hidden pointer-events-none"
            style={{ zIndex: 20 }}
          >
            <svg
              viewBox="0 0 430 295"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              <defs>
                <linearGradient id="leftFold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6f1623" />
                  <stop offset="100%" stopColor="#420a13" />
                </linearGradient>
                <linearGradient id="rightFold" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#661320" />
                  <stop offset="100%" stopColor="#3a0810" />
                </linearGradient>
                <linearGradient id="bottomFold" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#4e0d17" />
                  <stop offset="65%" stopColor="#6b1522" />
                  <stop offset="100%" stopColor="#7f1b29" />
                </linearGradient>
                <filter id="foldShadow" x="-10%" y="-10%" width="120%" height="130%">
                  <feDropShadow dx="0" dy="-4" stdDeviation="6" floodColor="#000000" floodOpacity="0.45" />
                </filter>
              </defs>
              <polygon points="0,0 215,158 0,295" fill="url(#leftFold)" />
              <polygon points="430,0 215,158 430,295" fill="url(#rightFold)" />
              <polygon
                points="0,295 215,146 430,295"
                fill="url(#bottomFold)"
                filter="url(#foldShadow)"
              />
              <polyline
                points="2,293 215,148 428,293"
                fill="none"
                stroke="rgba(235, 204, 138, 0.36)"
                strokeWidth="1.15"
              />
            </svg>

            <div className="absolute inset-0 paper-grain opacity-90 pointer-events-none" />

            {/* Reflejo especular dinámico guiado por el cursor */}
            <div
              ref={sheenRef}
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{ opacity: 0, mixBlendMode: 'screen' }}
            />

            {/* Filo sutil dorado superior del bolsillo */}
            <div className="absolute inset-0 rounded-[7px] ring-1 ring-inset ring-[#e8cf97]/20" />

            <div
              className={`absolute bottom-4 inset-x-0 text-center px-4 transition-all duration-500 ${
                isOpening ? 'opacity-20 translate-y-1' : 'opacity-100 translate-y-0'
              }`}
            >
              <p
                className="text-base sm:text-lg text-[#f0dcb4]/92 tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}
              >
                {CARD_CONTENT.envelopeGreeting}
              </p>
            </div>
          </div>

          {/* 5. Ondas y destello dorado al romper el sello */}
          {isOpening && (
            <div
              className="pointer-events-none absolute left-1/2 top-[51%]"
              style={{ zIndex: 38 }}
            >
              <span className="absolute w-20 h-20 rounded-full border border-[#f5dfa4] animate-seal-ring" />
              <span className="absolute w-20 h-20 rounded-full border border-[#e3b85e]/70 animate-seal-ring-delayed" />
              <span
                className="absolute w-24 h-24 rounded-full blur-lg animate-seal-flash"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,244,205,0.95) 0%, rgba(226,184,96,0.5) 40%, transparent 72%)'
                }}
              />
            </div>
          )}

          {/* 6. Sello de lacre dorado con reflejo metálico animado */}
          <div
            className={`absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out ${
              isOpening
                ? 'scale-125 -translate-y-[65%] opacity-0 pointer-events-none'
                : 'scale-100 opacity-100 group-hover:scale-108 group-active:scale-95'
            }`}
            style={{ zIndex: 40 }}
          >
            <div className="relative w-[78px] h-[78px] sm:w-[88px] sm:h-[88px] flex items-center justify-center animate-wax">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <radialGradient id="waxGold" cx="32%" cy="28%" r="72%">
                    <stop offset="0%" stopColor="#fff0be" />
                    <stop offset="38%" stopColor="#d9aa52" />
                    <stop offset="82%" stopColor="#946821" />
                    <stop offset="100%" stopColor="#63400e" />
                  </radialGradient>
                  <radialGradient id="waxInner" cx="68%" cy="72%" r="65%">
                    <stop offset="0%" stopColor="#ecc879" />
                    <stop offset="100%" stopColor="#855a19" />
                  </radialGradient>
                </defs>
                <path
                  d="M50,4 C60,3 69,7 77,13 C86,19 94,28 95,40 C97,52 93,64 87,74 C80,85 69,93 56,95 C43,97 30,94 20,86 C10,78 4,66 4,52 C4,39 8,25 17,16 C26,7 38,5 50,4 Z"
                  fill="url(#waxGold)"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="33"
                  fill="url(#waxInner)"
                  stroke="#f9e6ad"
                  strokeOpacity="0.58"
                  strokeWidth="1.25"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="28"
                  fill="none"
                  stroke="#5c3b0c"
                  strokeOpacity="0.42"
                  strokeWidth="0.9"
                />
              </svg>

              {/* Brillo metálico periódico sobre el sello */}
              <div className="absolute inset-2 rounded-full overflow-hidden pointer-events-none">
                <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-seal-glint" />
              </div>

              <span
                className="absolute inset-0 flex items-center justify-center text-[15px] sm:text-[17px] font-semibold tracking-wider text-[#4b2d06] drop-shadow-[0_1px_0_rgba(255,235,175,0.75)]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {CARD_CONTENT.monogram}
              </span>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpen}
        className={`mt-10 group flex flex-col items-center gap-2 focus:outline-none transition-all duration-500 ${
          isOpening ? 'opacity-0 translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#ebd5a7] group-hover:text-white transition-colors">
          Toca el sello para abrir
        </span>
        <span className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#d6b36a] to-transparent group-hover:w-24 transition-all duration-500" />
        <span className="text-[11px] text-[#cbbca1]/65 font-light">
          Recomendado con sonido activo
        </span>
      </button>
    </div>
  );
}
