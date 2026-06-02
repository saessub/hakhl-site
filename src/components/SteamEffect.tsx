'use client';

import { useEffect, useRef } from 'react';

interface SteamParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  life: number;
  maxLife: number;
}

export default function SteamEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<SteamParticle[]>([]);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create steam particles from the döner position (bottom center)
    const createParticle = (): SteamParticle => {
      const centerX = canvas.width / 2;
      const spread = 150;
      return {
        x: centerX + (Math.random() - 0.5) * spread,
        y: canvas.height * 0.65, // Start from döner position
        size: Math.random() * 30 + 20,
        speedY: -(Math.random() * 1.5 + 0.5),
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        life: 1,
        maxLife: Math.random() * 200 + 150,
      };
    };

    // Animation loop
    let frameCount = 0;
    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create new particles periodically
      frameCount++;
      if (frameCount % 3 === 0) {
        for (let i = 0; i < 2; i++) {
          particlesRef.current.push(createParticle());
        }
      }

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.life--;
        particle.y += particle.speedY;
        particle.x += particle.speedX + Math.sin(particle.life * 0.05) * 0.3;
        particle.size += 0.15;
        particle.opacity = (particle.life / particle.maxLife) * 0.4;

        if (particle.life <= 0 || particle.opacity <= 0) {
          return false;
        }

        // Draw steam particle
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size
        );
        gradient.addColorStop(
          0,
          `rgba(255, 255, 255, ${particle.opacity * 0.3})`
        );
        gradient.addColorStop(
          0.5,
          `rgba(200, 180, 150, ${particle.opacity * 0.15})`
        );
        gradient.addColorStop(1, 'rgba(200, 180, 150, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      // Limit particles
      if (particlesRef.current.length > 100) {
        particlesRef.current = particlesRef.current.slice(-100);
      }

      animationIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}