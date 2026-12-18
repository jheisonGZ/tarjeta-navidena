import React from 'react';
import { ImagePlus, Volume2, VolumeX } from './Icons.jsx';
import { CARD_CONTENT } from '../config/cardContent.js';

export default function HeaderBar({ isMuted, onToggleMute, onRequestUpload }) {
  return (
    <header className="relative z-30 w-full max-w-3xl mx-auto px-5 pt-5 pb-2 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#d6b36a]/80" />
        <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#e5cfa0]/75 font-medium">
          Navidad · {CARD_CONTENT.year}
        </span>
      </div>

      <div className="flex items-center gap-4 text-[#e5cfa0]/75">
        <button
          type="button"
          onClick={onRequestUpload}
          title="Cambiar imagen de la tarjeta"
          aria-label="Cambiar imagen de la tarjeta"
          className="p-2 -m-2 hover:text-[#fff5df] active:scale-90 transition"
        >
          <ImagePlus className="w-[18px] h-[18px]" />
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          title={isMuted ? 'Activar sonido' : 'Silenciar'}
          aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
          className="p-2 -m-2 hover:text-[#fff5df] active:scale-90 transition"
        >
          {isMuted ? (
            <VolumeX className="w-[18px] h-[18px] text-[#e08a8a]" />
          ) : (
            <Volume2 className="w-[18px] h-[18px]" />
          )}
        </button>
      </div>
    </header>
  );
}
