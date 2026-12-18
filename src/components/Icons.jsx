import React from 'react';

const IconBase = ({ className = 'w-4 h-4', strokeWidth = 1.6, style, children }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const Volume2 = (props) => (
  <IconBase {...props}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </IconBase>
);

export const VolumeX = (props) => (
  <IconBase {...props}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="22" y1="9" x2="16" y2="15" />
    <line x1="16" y1="9" x2="22" y2="15" />
  </IconBase>
);

export const Sparkles = (props) => (
  <IconBase {...props}>
    <path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8-4.8-1.7 4.8-1.7L12 3z" />
    <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
  </IconBase>
);

export const RotateCcw = (props) => (
  <IconBase {...props}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </IconBase>
);

export const Maximize2 = (props) => (
  <IconBase {...props}>
    <polyline points="15 3 21 3 21 9" />
    <polyline points="9 21 3 21 3 15" />
    <line x1="21" y1="3" x2="14" y2="10" />
    <line x1="3" y1="21" x2="10" y2="14" />
  </IconBase>
);

export const X = (props) => (
  <IconBase {...props}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </IconBase>
);

export const ImagePlus = (props) => (
  <IconBase {...props}>
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
    <line x1="16" y1="5" x2="22" y2="5" />
    <line x1="19" y1="2" x2="19" y2="8" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </IconBase>
);

export const Play = (props) => (
  <IconBase {...props}>
    <polygon points="7 4 19 12 7 20 7 4" fill="currentColor" stroke="none" />
  </IconBase>
);

export const Pause = (props) => (
  <IconBase {...props}>
    <rect x="6" y="4" width="3.5" height="16" rx="1" fill="currentColor" stroke="none" />
    <rect x="14.5" y="4" width="3.5" height="16" rx="1" fill="currentColor" stroke="none" />
  </IconBase>
);

export const SkipForward = (props) => (
  <IconBase {...props}>
    <polygon points="5 5 14 12 5 19 5 5" />
    <line x1="18" y1="5" x2="18" y2="19" />
  </IconBase>
);
