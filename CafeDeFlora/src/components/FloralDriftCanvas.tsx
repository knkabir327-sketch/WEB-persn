"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  type: "rose-petal" | "sage-leaf" | "sparkle" | "gold-dust";
  opacity: number;
  color: string;
  wobble: number;
  wobbleSpeed: number;
}

export default function FloralDriftCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isRunning = true;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas || !isRunning) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    // Color palettes for particles
    const petalColors = [
      "rgba(243, 216, 208, 0.85)", // Soft Blush
      "rgba(228, 155, 155, 0.8)",  // French Rose
      "rgba(235, 180, 180, 0.75)", // Light Rose
      "rgba(214, 126, 126, 0.7)",  // Deep Rose
    ];

    const leafColors = [
      "rgba(91, 117, 99, 0.75)",  // Vintage Sage
      "rgba(140, 168, 148, 0.7)", // Light Sage
      "rgba(71, 97, 79, 0.65)",   // Deep Sage
    ];

    const sparkleColors = [
      "rgba(212, 163, 115, 0.9)", // Warm Rose Gold
      "rgba(234, 208, 168, 0.95)", // Pale Gold
      "rgba(255, 235, 200, 0.85)", // Bright Cream Gold
    ];

    const particleCount = Math.min(45, Math.floor(window.innerWidth / 30));
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const rand = Math.random();
      let type: Particle["type"] = "rose-petal";
      let color = petalColors[Math.floor(Math.random() * petalColors.length)];

      if (rand < 0.5) {
        type = "rose-petal";
        color = petalColors[Math.floor(Math.random() * petalColors.length)];
      } else if (rand < 0.75) {
        type = "sage-leaf";
        color = leafColors[Math.floor(Math.random() * leafColors.length)];
      } else if (rand < 0.9) {
        type = "sparkle";
        color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
      } else {
        type = "gold-dust";
        color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
      }

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: type === "rose-petal" ? 10 + Math.random() * 12 : type === "sage-leaf" ? 8 + Math.random() * 10 : 2 + Math.random() * 4,
        speedX: (Math.random() - 0.4) * 0.7,
        speedY: 0.4 + Math.random() * 0.9,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        type,
        opacity: 0.3 + Math.random() * 0.6,
        color,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.015 + Math.random() * 0.02,
      });
    }

    const drawRosePetal = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      color: string,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;

      // Draw graceful curved petal shape
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.8, -size * 0.7, size * 0.9, size * 0.4, 0, size);
      ctx.bezierCurveTo(-size * 0.9, size * 0.4, -size * 0.8, -size * 0.7, 0, -size);
      ctx.closePath();
      ctx.fill();

      // Subtle delicate center vein
      ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.6);
      ctx.quadraticCurveTo(size * 0.1, 0, 0, size * 0.7);
      ctx.stroke();

      ctx.restore();
    };

    const drawSageLeaf = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      color: string,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;

      // Draw tapered botanical leaf shape
      ctx.beginPath();
      ctx.moveTo(0, -size * 1.2);
      ctx.quadraticCurveTo(size * 0.6, 0, 0, size * 1.2);
      ctx.quadraticCurveTo(-size * 0.6, 0, 0, -size * 1.2);
      ctx.closePath();
      ctx.fill();

      // Delicate leaf stem vein
      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.9);
      ctx.lineTo(0, size * 0.9);
      ctx.stroke();

      ctx.restore();
    };

    const drawSparkle = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      color: string,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;

      // Draw 4-point luxury shimmer star
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.lineTo(Math.cos(((i * 90) * Math.PI) / 180) * size * 2.2, Math.sin(((i * 90) * Math.PI) / 180) * size * 2.2);
        ctx.lineTo(Math.cos(((i * 90 + 45) * Math.PI) / 180) * (size * 0.6), Math.sin(((i * 90 + 45) * Math.PI) / 180) * (size * 0.6));
      }
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const drawGoldDust = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      opacity: number
    ) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.shadowColor = "rgba(212, 163, 115, 0.5)";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Organic oscillation (gentle floating breeze)
        p.wobble += p.wobbleSpeed;
        const driftX = Math.sin(p.wobble) * 0.7;

        p.x += p.speedX + driftX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        // Interactive cursor repulsion / wind effect
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140;

          if (dist < maxDist) {
            const force = (1 - dist / maxDist) * 2.5;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
            p.rotation += 0.05 * force;
          }
        }

        // Wrap around borders gracefully
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        // Render based on particle type
        if (p.type === "rose-petal") {
          drawRosePetal(ctx, p.x, p.y, p.size, p.rotation, p.color, p.opacity);
        } else if (p.type === "sage-leaf") {
          drawSageLeaf(ctx, p.x, p.y, p.size, p.rotation, p.color, p.opacity);
        } else if (p.type === "sparkle") {
          drawSparkle(ctx, p.x, p.y, p.size, p.rotation, p.color, p.opacity);
        } else {
          drawGoldDust(ctx, p.x, p.y, p.size, p.color, p.opacity);
        }
      }

      if (isRunning) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      isRunning = false;
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-80"
      style={{ mixBlendMode: "multiply" }}
    />
  );
}
