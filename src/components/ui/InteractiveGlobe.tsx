"use client";

import { useRef, useEffect, useCallback } from "react";

/* ═══════════════════════════════════════════
   Orb Globe — canvas 2D, no Three.js needed
   ═══════════════════════════════════════════ */

const N = 160;
const ORB_R = 26;
const GOLDEN = (1 + Math.sqrt(5)) / 2;

/** Pre-compute Fibonacci sphere positions */
const ORBS = Array.from({ length: N }, (_, i) => ({
  theta: (2 * Math.PI * i) / GOLDEN,
  phi: Math.acos(1 - (2 * (i + 0.5)) / N),
  pushX: 0,   /* smoothed hover displacement */
  pushY: 0,
}));

export function InteractiveGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -999, y: -999 });
  const raf = useRef<number>(0);

  const onMove = useCallback((e: MouseEvent) => {
    const cv = canvasRef.current;
    if (!cv) return;
    const rect = cv.getBoundingClientRect();
    mouse.current.x = e.clientX - rect.left;
    mouse.current.y = e.clientY - rect.top;
  }, []);

  const onLeave = useCallback(() => {
    mouse.current.x = -999;
    mouse.current.y = -999;
  }, []);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    /* Resize canvas to container */
    const resize = () => {
      const rect = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = rect.width * dpr;
      cv.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    cv.addEventListener("mousemove", onMove);
    cv.addEventListener("mouseleave", onLeave);

    let angle = 0;
    let time = 0;
    let lastTs = 0;

    const draw = (ts: number) => {
      /* Delta time for frame-rate independent smoothness */
      const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
      lastTs = ts;

      const W = cv.getBoundingClientRect().width;
      const H = cv.getBoundingClientRect().height;
      const cx = W / 2;
      const cy = H / 2;
      const R = Math.min(W, H) * 0.3;

      ctx.clearRect(0, 0, W, H);
      time += dt;

      /* Breathing — eased sine for smoother peaks */
      const breathRaw = Math.sin(time * 4.19);
      const breathSin = breathRaw * (0.5 + 0.5 * Math.abs(breathRaw)); /* ease-in-out feel */
      const breathPeakRaw = Math.max(0, breathSin);

      /* Rotation — steady with gentle breath influence */
      angle += (0.0015 + breathPeakRaw * 0.001) * (dt / 0.016);
      const breath = 1 + breathSin * 0.04;
      const breathPeak = Math.max(0, breathSin);
      const Rb = R * breath;

      /* Project & sort */
      const lerpSpeed = 1 - Math.pow(0.001, dt); /* smooth ~60fps lerp */
      const projected = ORBS.map((o, i) => {
        const x3 = Rb * Math.sin(o.phi) * Math.cos(o.theta + angle);
        const y3 = Rb * Math.cos(o.phi);
        const z3 = Rb * Math.sin(o.phi) * Math.sin(o.theta + angle);

        let px = cx + x3;
        let py = cy + y3;

        /* Hover push — compute target then lerp */
        const dx = px - mouse.current.x;
        const dy = py - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const hover = dist < 70 ? 1 - dist / 70 : 0;

        let targetPushX = 0;
        let targetPushY = 0;
        if (hover > 0.05) {
          const ox = px - cx;
          const oy = py - cy;
          const len = Math.sqrt(ox * ox + oy * oy) || 1;
          targetPushX = (ox / len) * hover * 35;
          targetPushY = (oy / len) * hover * 35;
        }
        o.pushX += (targetPushX - o.pushX) * lerpSpeed;
        o.pushY += (targetPushY - o.pushY) * lerpSpeed;
        px += o.pushX;
        py += o.pushY;

        return { x: px, y: py, z: z3, Rb, hover };
      }).sort((a, b) => a.z - b.z);

      const orbR = ORB_R * (R / 200); /* scale orb size to canvas */

      for (const p of projected) {
        const depth = (p.z + p.Rb) / (2 * p.Rb);
        const scale = 0.55 + depth * 0.45;
        const r = orbR * scale;

        const { hover } = p;

        /* Stroke */
        const edgeAlpha = 0.2 + depth * 0.4;
        const strokeCol =
          hover > 0.15
            ? `rgba(78,205,196,${Math.min(edgeAlpha + hover * 0.4, 1).toFixed(3)})`
            : `rgba(78,205,196,${edgeAlpha.toFixed(3)})`;

        /* Fill — center brightens with breath */
        const brt = breathPeak * depth;
        const cR = Math.round(14 + brt * 50);
        const cG = Math.round(30 + brt * 100);
        const cB = Math.round(50 + brt * 130);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        grad.addColorStop(0, `rgb(${cR},${cG},${cB})`);
        grad.addColorStop(
          0.55,
          `rgb(${Math.round(8 + brt * 15)},${Math.round(18 + brt * 30)},${Math.round(30 + brt * 40)})`,
        );
        grad.addColorStop(1, "#060e1a");

        /* Draw */
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 1.3;
        ctx.stroke();

        /* Hover glow */
        if (hover > 0.15) {
          const halo = ctx.createRadialGradient(p.x, p.y, r, p.x, p.y, r * 1.8);
          halo.addColorStop(0, `rgba(78,205,196,${(hover * 0.15).toFixed(3)})`);
          halo.addColorStop(1, "transparent");
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 1.8, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();
        }
      }

      raf.current = requestAnimationFrame(draw);
    };

    raf.current = requestAnimationFrame((ts) => draw(ts));

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", resize);
      cv.removeEventListener("mousemove", onMove);
      cv.removeEventListener("mouseleave", onLeave);
    };
  }, [onMove, onLeave]);

  return (
    <canvas
      ref={canvasRef}
      className={className ?? "h-full w-full"}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}
