import React from 'react';
import { X } from './Icons.jsx';

export default function FullscreenModal({ imageSrc, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar vista ampliada"
        className="absolute top-5 right-5 p-2.5 rounded-full text-[#f2e5cb]/80 hover:text-white bg-white/10 hover:bg-white/20 transition"
      >
        <X className="w-5 h-5" />
      </button>

      <img
        src={imageSrc}
        alt="Tarjeta navideña ampliada"
        className="max-w-full max-h-[84dvh] rounded-[6px] shadow-2xl object-contain"
        onClick={(e) => e.stopPropagation()}
      />

      <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-[#d6c5a5]/60">
        Gira tu celular para ver cada detalle
      </p>
    </div>
  );
}
