import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  density?: number;
  maxDistance?: number;
  speed?: number;
  mouseRadius?: number;
  mouseBoost?: number;

  // Cluster
  clusterRight?: boolean;
  clusterTop?: boolean;
  clusterStrength?: number; // 0..1

  // Starfield (estrellitas)
  stars?: boolean;
  starsCount?: number;
  starsOpacity?: number; // 0..1
};

type Dot = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

type Star = {
  x: number;
  y: number;
  r: number;
  color: "red" | "blue" | "white";
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
  );
}

export default function ConnectingDotsCanvas({
  className,
  density = 1.12,
  maxDistance = 155,
  speed = 0.26,
  mouseRadius = 240,
  mouseBoost = 0.8,

  clusterRight = true,
  clusterTop = true,
  clusterStrength = 0.8,

  stars = true,
  starsCount = 130,
  starsOpacity = 0.22,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (prefersReducedMotion()) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    let dots: Dot[] = [];
    let starfield: Star[] = [];

    const mouse = { x: 0, y: 0, inside: false };

    const clamp = (v: number, min: number, max: number) =>
      Math.max(min, Math.min(max, v));

    const rand = (min: number, max: number) =>
      min + Math.random() * (max - min);

    const biased = (strength: number) => {
      // 0.0 => uniforme
      // 1.0 => muy sesgado hacia 0
      const s = clamp(strength, 0, 1);
      return Math.pow(Math.random(), 1 + s * 4);
    };

    const seededX = () => {
      if (!clusterRight) return Math.random() * width;

      // 70% nacen cerca del borde derecho
      const inCluster = Math.random() < 0.7;
      if (!inCluster) return Math.random() * width;

      const rightStart = width * 0.55; // más ancho del cluster
      const t = 1 - biased(clusterStrength); // sesgo hacia 1 (derecha)
      return rightStart + t * (width - rightStart);
    };

    const seededY = () => {
      if (!clusterTop) return Math.random() * height;

      // 70% nacen cerca del borde superior
      const inCluster = Math.random() < 0.7;
      if (!inCluster) return Math.random() * height;

      const topEnd = height * 0.55;
      const t = biased(clusterStrength); // sesgo hacia 0 (arriba)
      return t * topEnd;
    };

    const buildStars = () => {
      if (!stars) {
        starfield = [];
        return;
      }

      // star count proporcional al área
      const area = width * height;
      const base = Math.floor((area / 120000) * starsCount);
      const count = clamp(base, 80, 220);

      const pickColor = (): Star["color"] => {
        const r = Math.random();
        if (r < 0.1) return "red";
        if (r < 0.22) return "blue";
        return "white";
      };

      starfield = Array.from({ length: count }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(0.6, 1.6),
        color: pickColor(),
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // dots por área
      const area = width * height;
      const count = clamp(Math.floor((area / 100000) * (18 * density)), 24, 95);

      dots = Array.from({ length: count }).map(() => {
        const angle = Math.random() * Math.PI * 2;
        const sp = speed * (0.6 + Math.random() * 0.9);

        return {
          x: seededX(),
          y: seededY(),
          vx: Math.cos(angle) * sp,
          vy: Math.sin(angle) * sp,
          r: rand(1.1, 2.5),
        };
      });

      buildStars();
    };

    const setMouseFromEvent = (clientX: number, clientY: number) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      mouse.x = clamp(clientX - rect.left, 0, rect.width);
      mouse.y = clamp(clientY - rect.top, 0, rect.height);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.inside = true;
      setMouseFromEvent(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      mouse.inside = false;
    };

    const drawStars = () => {
      if (!stars || starfield.length === 0) return;

      for (const s of starfield) {
        let fill = `rgba(244,244,245,${starsOpacity})`; // white
        if (s.color === "red") fill = `rgba(244,63,94,${starsOpacity})`; // rose
        if (s.color === "blue") fill = `rgba(59,130,246,${starsOpacity})`; // blue

        ctx.beginPath();
        ctx.fillStyle = fill;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      // 1) starfield atrás
      drawStars();

      // mover dots
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;

        if (d.x <= 0 || d.x >= width) d.vx *= -1;
        if (d.y <= 0 || d.y >= height) d.vy *= -1;

        d.x = clamp(d.x, 0, width);
        d.y = clamp(d.y, 0, height);
      }

      const dotColor = "rgba(244, 244, 245, 0.52)";
      const lineColorBase = "rgba(59, 130, 246, "; // blue-500

      // 2) líneas con brillo
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // líneas entre puntos
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i];
          const b = dots[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            let alpha = (1 - dist / maxDistance) * 0.22;

            // boost cerca del mouse
            if (mouse.inside) {
              const mx = (a.x + b.x) / 2 - mouse.x;
              const my = (a.y + b.y) / 2 - mouse.y;
              const md = Math.sqrt(mx * mx + my * my);
              if (md < mouseRadius) {
                const boost = (1 - md / mouseRadius) * mouseBoost;
                alpha = Math.min(0.78, alpha + boost * 0.3);
              }
            }

            if (alpha > 0.01) {
              ctx.beginPath();
              ctx.strokeStyle = `${lineColorBase}${alpha})`;
              ctx.lineWidth = 1;
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // mouse → puntos
      if (mouse.inside) {
        for (const d of dots) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseRadius) {
            const alpha = Math.min(0.9, (1 - dist / mouseRadius) * 0.7);
            ctx.beginPath();
            ctx.strokeStyle = `${lineColorBase}${alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(d.x, d.y);
            ctx.stroke();
          }
        }

        // punto mouse
        ctx.beginPath();
        ctx.fillStyle = "rgba(244,244,245,0.26)";
        ctx.arc(mouse.x, mouse.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // 3) dots
      ctx.fillStyle = dotColor;
      for (const d of dots) {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(step);
    };

    resize();

    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onPointerMove, { passive: true });
    parent?.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", resize);

    rafRef.current = requestAnimationFrame(step);

    return () => {
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [
    density,
    maxDistance,
    speed,
    mouseRadius,
    mouseBoost,
    clusterRight,
    clusterTop,
    clusterStrength,
    stars,
    starsCount,
    starsOpacity,
  ]);

  return <canvas ref={canvasRef} className={className} />;
}
