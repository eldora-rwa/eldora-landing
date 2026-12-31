import { useEffect, useRef } from "react";

export function AsciiRipple({ dots = false }: { dots?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false;
    let width = 0,
      height = 0;
    let pointer: { x: number; y: number } | null = null;
    const drops: { x: number; y: number; at: number }[] = [];
    const resize = () => {
      const rect = box.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "12px monospace";
      ctx.textAlign = "center";
    };
    const move = (event: PointerEvent) => {
      const rect = box.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const leave = () => {
      pointer = null;
    };
    const click = (event: PointerEvent) => {
      if (reducedMotion.matches) return;
      move(event);
      if (pointer) drops.push({ ...pointer, at: performance.now() });
    };
    const draw = (time: number) => {
      if (!visible) return;
      ctx.clearRect(0, 0, width, height);
      for (let i = drops.length - 1; i >= 0; i--)
        if (time - drops[i].at > 3000) drops.splice(i, 1);
      for (let y = 7; y < height; y += 14)
        for (let x = 4; x < width; x += 9) {
          const d = Math.hypot(x - width / 2, y - height / 2) / 300;
          let n = Math.sin(d * 14 - time / 420) * 0.5 + 0.5;
          if (pointer)
            n +=
              Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 130) *
              0.35;
          for (const drop of drops) {
            const distance = Math.hypot(x - drop.x, y - drop.y);
            const wave = (time - drop.at) * 0.25;
            n += Math.max(0, 1 - Math.abs(distance - wave) / 24) * 0.6;
          }
          n = Math.min(1, n);
          if (dots) {
            const edge = Math.abs((2 * x) / width - 1);
            ctx.fillStyle = "white";
            ctx.globalAlpha = (0.06 + edge * 0.34) * (0.24 + n * 0.76);
            ctx.beginPath();
            ctx.arc(x, y, 0.7 + n * 1.1, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }
          ctx.fillStyle = `rgba(255,255,255,${Math.min(0.25, n * d * 0.22)})`;
          ctx.fillText(" .·:-=+*#%@"[Math.floor(n * 10)], x, y);
        }
      frame = requestAnimationFrame(draw);
    };
    const syncMotion = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) ctx.clearRect(0, 0, width, height);
      else if (visible) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      syncMotion();
    });
    reducedMotion.addEventListener("change", syncMotion);
    resize();
    observer.observe(box);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);
    box.addEventListener("pointerdown", click);
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncMotion);
      cancelAnimationFrame(frame);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
      box.removeEventListener("pointerdown", click);
      window.removeEventListener("resize", resize);
    };
  }, [dots]);
  return <canvas ref={canvasRef} aria-hidden="true" />;
}
