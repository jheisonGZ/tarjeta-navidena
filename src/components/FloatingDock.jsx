import React from 'react';
import { Maximize2, Pause, Play, RotateCcw, SkipForward, Sparkles } from './Icons.jsx';

export default function FloatingDock({
  isPlaying,
  isMuted,
  carolName,
  canFullscreen,
  onTogglePlay,
  onNextCarol,
  onMagicBurst,
  onOpenFullscreen,
  onReset
}) {
  return (
    <div className="mt-6 w-full max-w-md animate-dock">
      <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-full bg-[#121917]/75 backdrop-blur-xl border border-[#e5cfa0]/20 shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
        <div className="flex items-center gap-2.5 min-w-0 flex-1 pl-1">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pausar villancico' : 'Reproducir villancico'}
            className="w-8 h-8 rounded-full bg-[#e5cfa0] text-[#17120b] flex items-center justify-center shrink-0 hover:bg-[#f3e1b9] active:scale-90 transition"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={onNextCarol}
            title="Cambiar villancico"
            className="flex items-center gap-2 min-w-0 text-left group"
          >
            <span className="flex items-end gap-[2px] h-3.5 shrink-0" aria-hidden="true">
              {[0, 1, 2].map((bar) => (
                <span
                  key={bar}
                  className="w-[2px] rounded-full bg-[#d6b36a] transition-all"
                  style={{
                    height: isPlaying && !isMuted ? undefined : '4px',
                    animation:
                      isPlaying && !isMuted
                        ? `eqBar ${0.75 + bar * 0.2}s ease-in-out ${bar * 0.15}s infinite`
                        : 'none'
                  }}
                />
              ))}
            </span>
            <span className="text-xs text-[#f2e5cb]/90 group-hover:text-white truncate transition-colors">
              {carolName}
            </span>
          </button>
        </div>

        <span className="w-[1px] h-5 bg-[#e5cfa0]/20 shrink-0" aria-hidden="true" />

        <div className="flex items-center gap-1 pr-1 shrink-0">
          <button
            type="button"
            onClick={onNextCarol}
            title="Siguiente villancico"
            aria-label="Siguiente villancico"
            className="p-2 rounded-full text-[#e5cfa0]/80 hover:text-white hover:bg-white/10 active:scale-90 transition"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onMagicBurst}
            title="Destellos navideños"
            aria-label="Destellos navideños"
            className="p-2 rounded-full text-[#e5cfa0]/80 hover:text-[#ffe49e] hover:bg-white/10 active:scale-90 transition"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          {canFullscreen && (
            <button
              type="button"
              onClick={onOpenFullscreen}
              title="Ver en pantalla completa"
              aria-label="Ver en pantalla completa"
              className="p-2 rounded-full text-[#e5cfa0]/80 hover:text-white hover:bg-white/10 active:scale-90 transition"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onReset}
            title="Volver a cerrar el sobre"
            aria-label="Volver a cerrar el sobre"
            className="p-2 rounded-full text-[#e5cfa0]/80 hover:text-white hover:bg-white/10 active:scale-90 transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
