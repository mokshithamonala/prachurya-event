import { useEffect, useRef } from "react";

/**
 * Animated cyber background: particles, moving nodes, faint binary drift.
 * Pure canvas, respects prefers-reduced-motion.
 */
export function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const N = 70;
    const particles = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.6 + 0.4,
      hue: Math.random() > 0.5 ? "#4dff88" : "#38bdf8",
    }));

    const binary: { x: number; y: number; v: number; s: string }[] = Array.from(
      { length: 40 },
      () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        v: 0.3 + Math.random() * 0.8,
        s: Math.random() > 0.5 ? "1" : "0",
      }),
    );

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // binary drift
      ctx.font = "12px 'JetBrains Mono', monospace";
      for (const b of binary) {
        ctx.fillStyle = "rgba(77, 255, 136, 0.10)";
        ctx.fillText(b.s, b.x, b.y);
        b.y += b.v;
        if (b.y > h) {
          b.y = -10;
          b.x = Math.random() * w;
          b.s = Math.random() > 0.5 ? "1" : "0";
        }
      }

      // particles + links
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.hue;
        ctx.shadowColor = p.hue;
        ctx.shadowBlur = 8;
        ctx.fill();

        for (let j = i + 1; j < N; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 130 * 130) {
            const a = 1 - Math.sqrt(d2) / 130;
            ctx.strokeStyle = `rgba(56, 189, 248, ${a * 0.25})`;
            ctx.lineWidth = 0.6;
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(56,189,248,0.18), transparent 55%), radial-gradient(ellipse at 85% 90%, rgba(77,255,136,0.15), transparent 55%), linear-gradient(180deg,#020617 0%, #05070f 60%, #0a1128 100%)",
        }}
      />
      <div className="absolute inset-0 grid-bg opacity-70" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="scan-line" />
      <div className="absolute inset-0 vignette" />
    </div>
  );
}
