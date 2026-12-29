import { useEffect, useRef } from 'react';

interface FluidChromeCanvasProps {
  className?: string;
}

/**
 * Option 4-inspired interactive liquid-chrome metallic ribbon canvas.
 * Reacts smoothly to cursor movement at 60fps with zero WebGL failure modes.
 */
export function FluidChromeCanvas({ className = '' }: FluidChromeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.65, y: 0.5, tx: 0.65, ty: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerRef.current.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        pointerRef.current.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.055;
      ptr.y += (ptr.ty - ptr.y) * 0.055;

      // Deep pitch-black obsidian backdrop
      ctx.fillStyle = '#07080A';
      ctx.fillRect(0, 0, w, h);

      // Subtle ambient radial sheen following pointer
      const glow = ctx.createRadialGradient(w * ptr.x, h * ptr.y, 8, w * ptr.x, h * ptr.y, w * 0.65);
      glow.addColorStop(0, 'rgba(94, 234, 212, 0.16)');
      glow.addColorStop(0.45, 'rgba(255, 77, 45, 0.06)');
      glow.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Layered iridescent liquid-chrome silk strands
      const layers = 14;
      for (let i = 0; i < layers; i++) {
        const progress = i / (layers - 1);
        const phase = t * (0.65 + progress * 0.35) + i * 0.34;
        const amp = (14 + progress * 26) * (0.75 + Math.abs(ptr.y - 0.5) * 0.9);
        const baseY = h * (0.28 + progress * 0.44);

        ctx.beginPath();
        const steps = 42;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * w;
          const distToMouse = Math.exp(-Math.pow((u - ptr.x) * 3.1, 2));
          const warp = (ptr.y - 0.5) * 52 * distToMouse;
          const y =
            baseY +
            Math.sin(u * 5.2 + phase) * amp +
            Math.cos(u * 3.1 - phase * 0.7) * (amp * 0.48) +
            warp;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, `rgba(180, 198, 204, ${0.06 + progress * 0.14})`);
        grad.addColorStop(0.45, `rgba(148, 238, 224, ${0.18 + (1 - Math.abs(progress - 0.5)) * 0.34})`);
        grad.addColorStop(0.78, `rgba(244, 244, 241, ${0.14 + progress * 0.28})`);
        grad.addColorStop(1, `rgba(255, 77, 45, ${0.12 + progress * 0.18})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.1 + (1 - Math.abs(progress - 0.5)) * 1.65;
        ctx.stroke();
      }

      // Subtle architectural micro-grid overlay
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;
      for (let gx = 48; gx < w; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }

      if (!reducedMotion) {
        t += 0.016;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
