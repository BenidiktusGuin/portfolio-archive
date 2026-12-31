import { useEffect, useRef } from 'react';

export default function CrtCanvas({ burst }) {
  const canvasRef = useRef(null);
  const glitchBurstFramesRef = useRef(0);
  const lastBurstRef = useRef(burst);

  // External static burst requests (window "-" button, nav click, replay, power on)
  useEffect(() => {
    if (burst !== lastBurstRef.current) {
      lastBurstRef.current = burst;
      glitchBurstFramesRef.current = 18;
    }
  }, [burst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    let trackingY = 0;
    let rafId = 0;

    const resizeCanvas = () => {
      const rect = parent.getBoundingClientRect();
      // Keep internal resolution slightly lower for authentic retro pixel feel + smooth 60fps
      canvas.width = Math.max(240, Math.floor(rect.width * 0.72));
      canvas.height = Math.max(180, Math.floor(rect.height * 0.72));
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resizeCanvas);
      resizeObserver.observe(parent);
    }

    const drawCrtGlitch = () => {
      const w = canvas.width;
      const h = canvas.height;

      // Base vibrant deep blue gradient background
      const grad = ctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        w * 0.05,
        w * 0.5,
        h * 0.5,
        w * 0.75,
      );
      grad.addColorStop(0, '#1B38F5');
      grad.addColorStop(0.55, '#0B24C2');
      grad.addColorStop(1, '#040D54');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Rolling VHS tracking bar
      trackingY = (trackingY + 1.15) % (h + 60);
      const barY = trackingY - 30;
      const barGrad = ctx.createLinearGradient(0, barY, 0, barY + 28);
      barGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      barGrad.addColorStop(0.5, 'rgba(130, 190, 255, 0.22)');
      barGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = barGrad;
      ctx.fillRect(0, barY, w, 28);

      // Horizontal VHS static noise bands (top and bottom bands + occasional random bursts)
      const isBurst =
        glitchBurstFramesRef.current > 0 || Math.random() < 0.08;
      if (glitchBurstFramesRef.current > 0) glitchBurstFramesRef.current -= 1;

      const bandCount = isBurst ? 18 : 9;
      for (let i = 0; i < bandCount; i += 1) {
        // Favor top/bottom edges
        let y;
        if (i < 4) {
          y = Math.random() * (h * 0.22);
        } else if (i < 8) {
          y = h * 0.76 + Math.random() * (h * 0.22);
        } else {
          y = Math.random() * h;
        }

        const lineH = Math.random() * (isBurst ? 3.5 : 2) + 0.8;
        const alpha = Math.random() * (isBurst ? 0.55 : 0.35) + 0.12;
        ctx.fillStyle = `rgba(225, 238, 255, ${alpha})`;
        ctx.fillRect(0, y, w, lineH);
      }

      // Colorful micro-artifact pixels (magenta, cyan, yellow, white)
      const artifactColors = ['#ffffff', '#00f5ff', '#ff2a85', '#ffe600', '#6fa3ff'];
      const dotCount = isBurst ? 120 : 52;
      for (let i = 0; i < dotCount; i += 1) {
        const yZone =
          Math.random() < 0.65
            ? Math.random() < 0.5
              ? Math.random() * h * 0.2
              : h * 0.78 + Math.random() * h * 0.22
            : Math.random() * h;
        const x = Math.random() * w;
        const rw = Math.random() * 14 + 2;
        const rh = Math.random() * 1.6 + 0.7;
        ctx.fillStyle =
          artifactColors[Math.floor(Math.random() * artifactColors.length)];
        ctx.globalAlpha = Math.random() * 0.7 + 0.2;
        ctx.fillRect(x, yZone, rw, rh);
      }
      ctx.globalAlpha = 1;

      // Subtle random flicker
      if (Math.random() < 0.04) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.fillRect(0, 0, w, h);
      }

      rafId = requestAnimationFrame(drawCrtGlitch);
    };

    rafId = requestAnimationFrame(drawCrtGlitch);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      resizeObserver?.disconnect();
    };
  }, []);

  return <canvas id="crt-canvas" ref={canvasRef} />;
}
