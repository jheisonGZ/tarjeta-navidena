import React, { useEffect, useRef } from 'react';

function drawFourPointStar(ctx, x, y, outerR, color, alpha, rotation = 0) {
  const innerR = outerR * 0.28;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = `rgba(${color}, ${alpha})`;
  ctx.fill();
  ctx.restore();
}

function drawMiniSnowflake(ctx, x, y, radius, alpha, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(255, 253, 246, ${alpha})`;
  ctx.lineWidth = 1;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i += 1) {
    const angle = (Math.PI * i) / 3;
    const cx = Math.cos(angle);
    const sy = Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(cx * radius, sy * radius);
    ctx.stroke();

    // Pequeñas ramas en V cerca de la punta del copo
    const mid = radius * 0.62;
    const branch = radius * 0.34;
    ctx.beginPath();
    ctx.moveTo(cx * mid, sy * mid);
    ctx.lineTo(cx * mid + Math.cos(angle + 0.7) * branch, sy * mid + Math.sin(angle + 0.7) * branch);
    ctx.moveTo(cx * mid, sy * mid);
    ctx.lineTo(cx * mid + Math.cos(angle - 0.7) * branch, sy * mid + Math.sin(angle - 0.7) * branch);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Nieve realista con profundidad de campo, polvo de oro y estela navideña del puntero
 * (estrellas doradas, copos de nieve y destellos de acebo/champán).
 */
export default function SnowfallCanvas({ burstTrigger }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    if (burstTrigger === 0) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const cx = width / 2;
    const cy = height * 0.48;

    for (let i = 0; i < 42; i += 1) {
      const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.35;
      const speed = 1.4 + Math.random() * 4.0;
      const kind = i % 6 === 0 ? 'flake' : i % 3 === 0 ? 'star' : 'dot';
      particlesRef.current.push({
        kind,
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        size:
          kind === 'flake'
            ? 5 + Math.random() * 3.5
            : kind === 'star'
              ? 4 + Math.random() * 4
              : 1.2 + Math.random() * 2.6,
        alpha: 0.95,
        decay: 0.011 + Math.random() * 0.011,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.09,
        gravity: 0.042,
        color: Math.random() > 0.3 ? '245, 215, 142' : '255, 250, 235'
      });
    }
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let lastX = null;
    let lastY = null;

    const spawnTrailSpark = (x, y, count = 1, burst = false) => {
      if (prefersReduced) return;
      const list = particlesRef.current;
      if (list.length > 180) {
        list.splice(0, list.length - 160);
      }
      for (let i = 0; i < count; i += 1) {
        const roll = Math.random();
        const kind = roll > 0.8 ? 'flake' : roll > 0.48 ? 'star' : 'dot';
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 0.8 + Math.random() * 2.2 : 0.15 + Math.random() * 0.72;
        const palette = [
          '248, 222, 152', // oro champán
          '255, 250, 232', // marfil cálido
          '232, 182, 92',  // oro intenso
          '218, 72, 82'    // rojo acebo suave
        ];
        const color =
          kind === 'dot' && Math.random() > 0.78
            ? palette[3]
            : palette[Math.floor(Math.random() * 3)];

        list.push({
          kind,
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 0.85 : 0.35),
          size:
            kind === 'flake'
              ? 4.2 + Math.random() * 3.0
              : kind === 'star'
                ? 3.2 + Math.random() * 3.8
                : 1.2 + Math.random() * 2.0,
          alpha: kind === 'dot' ? 0.82 : 0.94,
          decay: burst ? 0.019 + Math.random() * 0.014 : 0.02 + Math.random() * 0.016,
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.1,
          gravity: kind === 'flake' ? 0.022 : 0.032,
          color
        });
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const x = e.clientX;
      const y = e.clientY;
      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        return;
      }
      const dist = Math.hypot(x - lastX, y - lastY);
      if (dist < 11) return;
      const count = dist > 40 ? 3 : 2;
      spawnTrailSpark(x, y, count, false);
      lastX = x;
      lastY = y;
    };

    const handlePointerDown = (e) => {
      spawnTrailSpark(e.clientX, e.clientY, 10, true);
    };

    const handlePointerLeave = () => {
      lastX = null;
      lastY = null;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    const flakeCount = width < 640 ? 60 : 95;
    const flakes = Array.from({ length: flakeCount }, (_, idx) => {
      const depth = idx % 3;
      const r =
        depth === 0
          ? 0.9 + Math.random() * 1.1
          : depth === 1
            ? 1.6 + Math.random() * 1.4
            : 2.8 + Math.random() * 2.2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r,
        depth,
        speedY:
          depth === 0
            ? 0.25 + Math.random() * 0.35
            : depth === 1
              ? 0.55 + Math.random() * 0.55
              : 0.9 + Math.random() * 0.7,
        swayAmp: 0.2 + Math.random() * 0.55,
        swayOffset: Math.random() * Math.PI * 2,
        opacity:
          depth === 0
            ? 0.22 + Math.random() * 0.25
            : depth === 1
              ? 0.45 + Math.random() * 0.35
              : 0.28 + Math.random() * 0.32
      };
    });

    let tick = 0;
    const render = () => {
      tick += 0.009;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += Math.sin(tick + f.swayOffset) * f.swayAmp;

        if (f.y > height + 12) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x > width + 12) f.x = -12;
        if (f.x < -12) f.x = width + 12;

        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.6);
        grad.addColorStop(0, `rgba(255, 253, 245, ${f.opacity})`);
        grad.addColorStop(0.55, `rgba(255, 253, 245, ${f.opacity * 0.45})`);
        grad.addColorStop(1, 'rgba(255, 253, 245, 0)');

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      const sparkles = particlesRef.current;
      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.975;
        s.vy += s.gravity ?? 0.04;
        s.alpha -= s.decay;
        if (s.rotation !== undefined) s.rotation += s.spin ?? 0;

        if (s.alpha <= 0) {
          sparkles.splice(i, 1);
          continue;
        }

        if (s.kind === 'flake') {
          drawMiniSnowflake(ctx, s.x, s.y, s.size, s.alpha, s.rotation);
        } else if (s.kind === 'star') {
          const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 1.9);
          halo.addColorStop(0, `rgba(${s.color}, ${s.alpha * 0.55})`);
          halo.addColorStop(1, `rgba(${s.color}, 0)`);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 1.9, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();
          drawFourPointStar(ctx, s.x, s.y, s.size, '255, 250, 232', s.alpha, s.rotation);
        } else {
          const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 2.5);
          glow.addColorStop(0, `rgba(${s.color}, ${s.alpha})`);
          glow.addColorStop(1, `rgba(${s.color}, 0)`);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }
      }

      animationId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-50"
      aria-hidden="true"
    />
  );
}
