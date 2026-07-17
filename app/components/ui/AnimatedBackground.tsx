"use client";

import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Mouse position
    let mouseX = -1000;
    let mouseY = -1000;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const onMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };
    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    // Stars
    const stars = Array.from({ length: 132 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.8,
      baseAlpha: Math.random() * 0.4 + 0.2,
      sparkle: 0,
      color: ["#ffffff", "#bfdbfe", "#c4b5fd", "#a5f3fc"][
        Math.floor(Math.random() * 4)
      ],
    }));

    // Shooting stars
    const shootingStars: {
      x: number;
      y: number;
      len: number;
      speed: number;
      angle: number;
      life: number;
      maxLife: number;
    }[] = [];

    const spawnShootingStar = () => {
      shootingStars.push({
        x: Math.random() * canvas.width * 0.8,
        y: Math.random() * canvas.height * 0.4,
        len: Math.random() * 80 + 40,
        speed: Math.random() * 6 + 4,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        life: 0,
        maxLife: 40 + Math.random() * 30,
      });
    };

    let frame = 0;
    const SPARKLE_RADIUS = 80;

    const drawStar = (cx: number, cy: number, outerR: number, innerR: number, points: number, rotation: number) => {
      ctx.beginPath();
      for (let i = 0; i < points * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const angle = (Math.PI * i) / points - Math.PI / 2 + rotation;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      // Find the closest star to the cursor (only one sparkles at a time)
      let closestIdx = -1;
      let closestDist = SPARKLE_RADIUS * SPARKLE_RADIUS;
      for (let i = 0; i < stars.length; i++) {
        const dx = stars[i].x - mouseX;
        const dy = stars[i].y - mouseY;
        const dist = dx * dx + dy * dy;
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
      }

      // Draw stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        if (i === closestIdx) {
          s.sparkle = Math.min(s.sparkle + 0.08, 1);
        } else {
          s.sparkle = Math.max(s.sparkle - 0.06, 0);
        }

        const targetAlpha = s.sparkle > 0 ? 0.4 + 0.6 * s.sparkle : s.baseAlpha;
        const currentAlpha = targetAlpha;
        const drawRadius = s.r + s.sparkle * 2;
        const innerRadius = drawRadius * 0.4;

        drawStar(s.x, s.y, drawRadius, innerRadius, 4, frame * 0.005 + i);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = currentAlpha;
        ctx.fill();

        // Sparkle glow
        if (s.sparkle > 0.3) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, drawRadius + 4 * s.sparkle, 0, Math.PI * 2);
          const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, drawRadius + 4 * s.sparkle);
          glow.addColorStop(0, `rgba(255,255,255,${0.3 * s.sparkle})`);
          glow.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = glow;
          ctx.fill();
        }
      }

      // Draw shooting stars
      if (frame % 180 === 0) spawnShootingStar();

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.life++;

        if (ss.life > ss.maxLife || ss.x > canvas.width || ss.y > canvas.height) {
          shootingStars.splice(i, 1);
          continue;
        }

        const progress = ss.life / ss.maxLife;
        const alpha = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;

        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(
          ss.x - Math.cos(ss.angle) * ss.len,
          ss.y - Math.sin(ss.angle) * ss.len
        );
        const grad = ctx.createLinearGradient(
          ss.x, ss.y,
          ss.x - Math.cos(ss.angle) * ss.len,
          ss.y - Math.sin(ss.angle) * ss.len
        );
        grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
      }}
    >
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
      {/* Nebula glow overlays */}
      <div className="nebula nebula-1" />
      <div className="nebula nebula-2" />
      <div className="nebula nebula-3" />
    </div>
  );
}
