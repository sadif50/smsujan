'use client';

import React, { useEffect, useRef } from 'react';

export const Particles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: {
      x: number;
      y: number;
      radius: number;
      dx: number;
      dy: number;
      alpha: number;
    }[] = [];    const createParticle = (x: number, y: number) => ({
      x,
      y,
      radius: Math.random() * 2.5 + 1.5, // Slightly larger particles
      dx: (Math.random() - 0.5) * 0.8, // Slightly slower movement
      dy: (Math.random() - 0.5) * 0.8,
      alpha: Math.random() * 0.6 + 0.4, // Higher minimum opacity
    });

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];      // Increase particle count to 100 for more density
      for (let i = 0; i < 50; i++) {
        particles.push(
          createParticle(
            Math.random() * canvas.width,
            Math.random() * canvas.height
          )
        );
      }
    };

    const animate = () => {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.dx;
        particle.y += particle.dy;
        particle.alpha -= 0.003; // Slower fade out

        if (particle.alpha <= 0) {
          const index = particles.indexOf(particle);
          particles.splice(index, 1);
          particles.push(
            createParticle(
              Math.random() * canvas.width,
              Math.random() * canvas.height
            )
          );
        }        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2, false);
        // Use a deeper purple color with higher opacity
        ctx.fillStyle = `rgba(124, 58, 237, ${particle.alpha * 0.8})`;
        ctx.fill();
      });

      // Draw connections
      particles.forEach((particle1, i) => {
        particles.slice(i + 1).forEach((particle2) => {      const dx = particle1.x - particle2.x;
          const dy = particle1.y - particle2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) { // Increase connection distance
            ctx.beginPath();
            // Use deeper purple for connections with higher opacity
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.3 * (1 - distance / 150)})`;
            ctx.lineWidth = 1.5; // Slightly thicker lines
            ctx.moveTo(particle1.x, particle1.y);
            ctx.lineTo(particle2.x, particle2.y);
            ctx.stroke();
          }
        });
      });
    };

    resize();
    animate();

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.7 }} // Increase overall opacity
    />
  );
};
