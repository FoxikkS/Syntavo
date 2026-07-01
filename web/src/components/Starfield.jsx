import { useEffect, useRef } from "react";

const STAR_COUNT = 110;
const COLORS = ["242, 239, 224", "122, 154, 85", "143, 176, 101"];

const CURSOR_RADIUS = 150;
const CURSOR_PULL = 24;

export default function Starfield() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let raf;

    function seed() {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      stars = Array.from({ length: STAR_COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.35,
        drift: Math.random() * 0.08 + 0.015,
        twinkleSpeed: Math.random() * 0.0012 + 0.0006,
        phase: Math.random() * Math.PI * 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function onMouseMove(e) {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    }

    function onMouseLeave() {
      mouseRef.current.x = -9999;
      mouseRef.current.y = -9999;
    }

    function tick(t) {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const { x: mx, y: my } = mouseRef.current;

      for (const s of stars) {
        const dx = mx - s.x;
        const dy = my - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let drawX = s.x;
        let drawY = s.y;
        let extraR = 0;
        let extraGlow = 0;

        if (dist < CURSOR_RADIUS) {
          const pull = 1 - dist / CURSOR_RADIUS;
          const ux = dist > 0.001 ? dx / dist : 0;
          const uy = dist > 0.001 ? dy / dist : 0;
          drawX += ux * CURSOR_PULL * pull;
          drawY += uy * CURSOR_PULL * pull;
          extraR = pull * 1.3;
          extraGlow = pull * 0.5;
        }

        const twinkle = 0.3 + Math.abs(Math.sin(t * s.twinkleSpeed + s.phase)) * 0.7;
        const alpha = Math.min(1, twinkle + extraGlow);

        ctx.beginPath();
        ctx.arc(drawX, drawY, s.r + extraR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(2)})`;
        ctx.fill();

        s.y += s.drift;
        if (s.y > h + 2) {
          s.y = -2;
          s.x = Math.random() * w;
        }
      }

      raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
