import React from 'react';
import { ImagePlus } from './Icons.jsx';

export default function CardUploadPlaceholder({ onRequestUpload }) {
  return (
    <div className="w-full aspect-[1.45/1] bg-[#161210] flex flex-col items-center justify-center text-center px-6 py-8">
      <div className="w-12 h-12 rounded-full border border-[#d6b36a]/40 flex items-center justify-center mb-4 text-[#e5c989]">
        <ImagePlus className="w-5 h-5" />
      </div>
      <p
        className="text-2xl text-[#f3e5c8] mb-1.5"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        Coloca tu postal navideña
      </p>
      <p className="text-xs text-[#d6c7ae]/70 max-w-xs mb-6 leading-relaxed">
        Selecciona <span className="text-[#e8cf97]">tu imagen navideña</span> para integrarla dentro del sobre.
      </p>
      <button
        type="button"
        onClick={onRequestUpload}
        className="text-xs uppercase tracking-[0.22em] text-[#e8cf97] border-b border-[#e8cf97]/50 hover:border-[#e8cf97] pb-1 transition-colors"
      >
        Seleccionar imagen
      </button>
    </div>
  );
}
