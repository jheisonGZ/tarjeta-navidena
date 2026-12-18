import React, { useRef, useState } from 'react';
import CardUploadPlaceholder from './CardUploadPlaceholder.jsx';
import FloatingDock from './FloatingDock.jsx';

export default function OpenedCardView({
  imageSrc,
  imageFailed,
  onImageError,
  onRequestUpload,
  onOpenFullscreen,
  dockProps
}) {
  const cardRef = useRef(null);
  const sheenRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 7;

    cardRef.current.style.setProperty('--card-rx', `${rotateX.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--card-ry', `${rotateY.toFixed(2)}deg`);
    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255, 240, 200, 0.16) 0%, rgba(255, 224, 150, 0.04) 38%, transparent 65%)`;
      sheenRef.current.style.opacity = '1';
    }
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
    if (cardRef.current) {
      cardRef.current.style.setProperty('--card-rx', '0deg');
      cardRef.current.style.setProperty('--card-ry', '0deg');
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full animate-reveal">
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setIsHovering(true)}
          onPointerLeave={handlePointerLeave}
          className={`card-tilt-wrap relative rounded-[12px] p-[1.5px] bg-gradient-to-br from-[#f3dfb0]/75 via-[#a6813c]/40 to-[#e8cf97]/30 shadow-[0_38px_90px_rgba(0,0,0,0.78),0_0_55px_rgba(214,179,106,0.12)] ${
            !isHovering ? 'card-tilt-rest' : ''
          }`}
        >
          <div className="relative rounded-[10.5px] overflow-hidden bg-[#120e0b]">
            {!imageFailed ? (
              <div
                onClick={onOpenFullscreen}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpenFullscreen()}
                aria-label="Ampliar tarjeta"
                className="relative cursor-zoom-in group"
              >
                <img
                  src={imageSrc}
                  alt="Tarjeta navideña de Sara Gallego y Luis Javier Aluma"
                  onError={onImageError}
                  className="w-full h-auto block object-contain max-h-[66dvh] mx-auto transition-transform duration-700 group-hover:scale-[1.012]"
                />
              </div>
            ) : (
              <CardUploadPlaceholder onRequestUpload={onRequestUpload} />
            )}

            {/* Brillo especular interactivo siguiendo el cursor */}
            <div
              ref={sheenRef}
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{ opacity: 0, mixBlendMode: 'screen' }}
            />

            {/* Barrido dorado inicial estilo foil */}
            <div
              className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/22 to-transparent"
              style={{ animation: 'lightSweep 2.4s 0.2s cubic-bezier(0.22, 1, 0.36, 1) 1 forwards' }}
            />
          </div>
        </div>
      </div>

      <FloatingDock
        {...dockProps}
        canFullscreen={!imageFailed}
        onOpenFullscreen={onOpenFullscreen}
      />
    </div>
  );
}
