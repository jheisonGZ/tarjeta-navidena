import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CAROLS } from './audio/carols.js';
import { ChristmasAudioEngine } from './audio/ChristmasAudioEngine.js';
import { CARD_CONTENT } from './config/cardContent.js';
import FullscreenModal from './components/FullscreenModal.jsx';
import HeaderBar from './components/HeaderBar.jsx';
import OpenedCardView from './components/OpenedCardView.jsx';
import SealedEnvelope from './components/SealedEnvelope.jsx';
import SnowfallCanvas from './components/SnowfallCanvas.jsx';

export default function App() {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'opening' | 'open'
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [carolIndex, setCarolIndex] = useState(0);
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [imageSrc, setImageSrc] = useState(() => {
    try {
      return localStorage.getItem(CARD_CONTENT.storageKey) || CARD_CONTENT.defaultImagePath;
    } catch {
      return CARD_CONTENT.defaultImagePath;
    }
  });

  const audioRef = useRef(null);
  const fileInputRef = useRef(null);
  const openTimerRef = useRef(null);

  useEffect(() => {
    audioRef.current = new ChristmasAudioEngine();

    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (audioRef.current) audioRef.current.cleanup();
    };
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    if (stage !== 'sealed') return;
    setStage('opening');
    setBurstTrigger((prev) => prev + 1);
    audioRef.current?.playEnvelopeOpenSound();

    openTimerRef.current = window.setTimeout(() => {
      setStage('open');
      setBurstTrigger((prev) => prev + 1);
      if (audioRef.current) {
        audioRef.current.startCarol(carolIndex);
        setIsPlaying(true);
      }
    }, 1720);
  }, [stage, carolIndex]);

  const handleReset = () => {
    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    audioRef.current?.stopCarol();
    setIsPlaying(false);
    setIsFullscreen(false);
    setStage('sealed');
  };

  const handleTogglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.stopCarol();
      setIsPlaying(false);
    } else {
      audioRef.current.startCarol(carolIndex);
      setIsPlaying(true);
    }
  };

  const handleNextCarol = () => {
    const nextIdx = (carolIndex + 1) % CAROLS.length;
    setCarolIndex(nextIdx);
    if (audioRef.current) {
      audioRef.current.startCarol(nextIdx);
      setIsPlaying(true);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioRef.current?.setMuted(nextMuted);
  };

  const handleMagicBurst = () => {
    setBurstTrigger((prev) => prev + 1);
    if (!isMuted) audioRef.current?.playSparkleChime();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;
      setImageSrc(dataUrl);
      setImageFailed(false);
      try {
        localStorage.setItem(CARD_CONTENT.storageKey, dataUrl);
      } catch {
        // Ignorar si excede el tamaño de localStorage
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerUpload = () => fileInputRef.current?.click();

  return (
    <div
      className="relative min-h-[100dvh] w-full overflow-x-hidden flex flex-col justify-between text-[#f5ecdc] selection:bg-[#d6b36a]/30"
      style={{
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        background: 'radial-gradient(ellipse at 50% 0%, #1c2d26 0%, #0d1614 48%, #070a0b 100%)'
      }}
    >
      {/* Ambiente cálido y textura de papel */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 paper-grain opacity-70" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[280px] rounded-full bg-[#d6b36a]/10 blur-[110px]" />
        <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-[#6b1420]/20 blur-[120px]" />
      </div>

      <SnowfallCanvas burstTrigger={burstTrigger} />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <HeaderBar
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onRequestUpload={triggerUpload}
      />

      <main className="relative z-30 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-4 w-full max-w-2xl mx-auto">
        {stage !== 'open' ? (
          <SealedEnvelope
            stage={stage}
            imageSrc={imageSrc}
            imageFailed={imageFailed}
            onImageError={() => setImageFailed(true)}
            onOpen={handleOpenEnvelope}
          />
        ) : (
          <OpenedCardView
            imageSrc={imageSrc}
            imageFailed={imageFailed}
            onImageError={() => setImageFailed(true)}
            onRequestUpload={triggerUpload}
            onOpenFullscreen={() => setIsFullscreen(true)}
            dockProps={{
              isPlaying,
              isMuted,
              carolName: CAROLS[carolIndex].name,
              onTogglePlay: handleTogglePlay,
              onNextCarol: handleNextCarol,
              onMagicBurst: handleMagicBurst,
              onReset: handleReset
            }}
          />
        )}
      </main>

      <footer className="relative z-30 text-center pb-5 pt-2 px-4">
        <p
          className="text-xs sm:text-sm tracking-wide text-[#d9c7a6]/60"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}
        >
          {CARD_CONTENT.signature}
        </p>
      </footer>

      {isFullscreen && !imageFailed && (
        <FullscreenModal imageSrc={imageSrc} onClose={() => setIsFullscreen(false)} />
      )}
    </div>
  );
}
