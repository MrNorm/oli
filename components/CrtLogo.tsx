import { useEffect, useRef, useState } from "react";
import { LOGO_BARS, LogoMark } from "@/components/LogoMark";
import { cn } from "@/lib/utils";

/** A thin slice of the picture, in logo units, moved sideways by `shift` pixels */
type Slip = { top: number; height: number; shift: number };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The striped "O" as a CRT picture: glowing red scan lines that hold still. Every 4 to 9 seconds a thin
 * slice slips a few pixels for a moment, unless the visitor has asked for less motion.
 */
export function CrtLogo({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const glow = document.createElement("canvas");
    const glowContext = glow.getContext("2d");
    if (!canvas || !context || !glowContext) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let visible = false;
    let stopped = false;

    const draw = (slip?: Slip) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      // The canvas is larger than the logo, which leaves room for the glow and the slips
      const margin = height * 0.06;
      const scale = (height - margin * 2) / 119;
      const pitch = height < 400 ? 3 : 4;

      context.clearRect(0, 0, width, height);
      context.fillStyle = "#ff2614";
      for (let y = 0; y < 119 * scale; y += pitch) {
        const top = y / scale;
        const shift = slip && top > slip.top && top < slip.top + slip.height ? slip.shift : 0;
        for (const [barX, barY, barWidth] of LOGO_BARS) {
          if (top < barY || top > barY + 9) continue;
          context.fillRect(margin + barX * scale + shift, margin + y, barWidth * scale, pitch * 0.66);
        }
      }

      // Glow: the same picture, shrunk and stretched back so it blurs
      glowContext.globalCompositeOperation = "copy";
      glowContext.drawImage(canvas, 0, 0, glow.width, glow.height);
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = 0.45;
      context.imageSmoothingQuality = "high";
      context.drawImage(glow, 0, 0, width, height);
      context.globalAlpha = 1;
      context.globalCompositeOperation = "source-over";
    };

    const glitch = async () => {
      const top = 8 + Math.random() * 95;
      const direction = Math.random() < 0.5 ? -1 : 1;
      draw({ top, height: 5, shift: direction * 9 });
      await wait(80);
      if (stopped) return;
      draw({ top: top + 1.5, height: 3, shift: direction * -4 });
      await wait(80);
      if (!stopped) draw();
    };

    const schedule = (delay: number) => {
      clearTimeout(timer);
      if (stopped || !visible || reducedMotion.matches) return;
      timer = setTimeout(async () => {
        await glitch();
        schedule(4000 + Math.random() * 5000);
      }, delay);
    };

    const resizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      glow.width = Math.max(1, Math.ceil(canvas.clientWidth / 10));
      glow.height = Math.max(1, Math.ceil(canvas.clientHeight / 10));
      draw();
      setDrawn(true);
    });
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule(1500);
    });
    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);

    return () => {
      stopped = true;
      clearTimeout(timer);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className={cn("relative aspect-[100/119]", className)}>
      {/* Shown until the canvas is ready, and when there is no JavaScript */}
      <LogoMark className={cn("size-full text-red", drawn && "invisible")} />
      {/* 6% of the canvas height on every side: 119 / 0.88 = 135.23 tall, so 8.11 units of margin */}
      <canvas ref={canvasRef} className="absolute top-[-6.82%] left-[-8.11%] h-[113.64%] w-[116.23%]" />
    </div>
  );
}
