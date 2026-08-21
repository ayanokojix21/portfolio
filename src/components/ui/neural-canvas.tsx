"use client";

import React, { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  layer: number;
  pulsePhase: number;
}

interface Pulse {
  sourceIdx: number;
  targetIdx: number;
  progress: number;
  speed: number;
}

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initNodes();
    };

    window.addEventListener("resize", handleResize);

    // Mouse coordinates for interactive synaptic pull
    const mouse = { x: -1000, y: -1000, maxDist: 160 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    let nodes: Node[] = [];
    let pulses: Pulse[] = [];

    const initNodes = () => {
      nodes = [];
      pulses = [];
      const count = Math.min(Math.floor((width * height) / 14000), 85);

      for (let i = 0; i < count; i++) {
        const radius = Math.random() * 2 + 1.5;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius,
          baseRadius: radius,
          layer: Math.floor(Math.random() * 3),
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    initNodes();

    let lastPulseTime = 0;

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Spawn action potentials (synaptic pulses) periodically
      if (time - lastPulseTime > 300 && nodes.length > 2) {
        lastPulseTime = time;
        const sourceIdx = Math.floor(Math.random() * nodes.length);
        // Find a nearby node
        for (let j = 0; j < nodes.length; j++) {
          if (sourceIdx !== j) {
            const dx = nodes[sourceIdx].x - nodes[j].x;
            const dy = nodes[sourceIdx].y - nodes[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) {
              pulses.push({
                sourceIdx,
                targetIdx: j,
                progress: 0,
                speed: 0.015 + Math.random() * 0.02,
              });
              break;
            }
          }
        }
      }

      // Update and draw synaptic connections (lines)
      const maxDistance = 140;
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];

        // Move nodes
        n1.x += n1.vx;
        n1.y += n1.vy;

        // Bounce on borders with soft margin
        if (n1.x < 0 || n1.x > width) n1.vx *= -1;
        if (n1.y < 0 || n1.y > height) n1.vy *= -1;

        // Subtle mouse interaction
        const mdx = n1.x - mouse.x;
        const mdy = n1.y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < mouse.maxDist) {
          const force = (1 - mDist / mouse.maxDist) * 0.8;
          n1.x += (mdx / mDist) * force;
          n1.y += (mdy / mDist) * force;
        }

        // Draw connections
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.22;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`; // Electric sky blue
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      // Update and draw action potential pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        pulse.progress += pulse.speed;

        if (pulse.progress >= 1) {
          pulses.splice(p, 1);
          continue;
        }

        const src = nodes[pulse.sourceIdx];
        const tgt = nodes[pulse.targetIdx];
        if (!src || !tgt) continue;

        const curX = src.x + (tgt.x - src.x) * pulse.progress;
        const curY = src.y + (tgt.y - src.y) * pulse.progress;

        ctx.beginPath();
        ctx.arc(curX, curY, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }

      // Draw neural nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.pulsePhase += 0.03;
        const currentRadius = n.baseRadius + Math.sin(n.pulsePhase) * 0.5;

        // Outer glow on some key nodes
        if (i % 4 === 0) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, currentRadius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? "#60a5fa" : i % 3 === 1 ? "#38bdf8" : "#818cf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-65 mix-blend-screen"
    />
  );
}
