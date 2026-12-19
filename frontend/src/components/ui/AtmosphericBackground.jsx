import { useEffect, useRef, useState } from 'react';

// Subtle animated gradient orbs for atmosphere
export function AtmosphericBackground({ className = '', reducedMotion = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    const orbs = [
      { x: 0.15, y: 0.2, r: 0.35, hue: 155, speed: 0.15, opacity: 0.08 },
      { x: 0.85, y: 0.15, r: 0.28, hue: 25, speed: 0.12, opacity: 0.06 },
      { x: 0.5, y: 0.85, r: 0.32, hue: 210, speed: 0.1, opacity: 0.05 },
      { x: 0.1, y: 0.7, r: 0.25, hue: 140, speed: 0.18, opacity: 0.04 },
      { x: 0.9, y: 0.6, r: 0.22, hue: 30, speed: 0.14, opacity: 0.04 },
    ];

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      orbs.forEach(orb => {
        const px = orb.x * w + Math.sin(time * orb.speed) * 30;
        const py = orb.y * h + Math.cos(time * orb.speed * 1.3) * 20;
        const radius = Math.max(w, h) * orb.r;

        const gradient = ctx.createRadialGradient(px, py, 0, px, py, radius);
        gradient.addColorStop(0, `hsla(${orb.hue}, 60%, 45%, ${orb.opacity})`);
        gradient.addColorStop(0.5, `hsla(${orb.hue}, 50%, 40%, ${orb.opacity * 0.5})`);
        gradient.addColorStop(1, `hsla(${orb.hue}, 40%, 35%, 0)`);

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      time += 0.008;
      animationId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 -z-10 pointer-events-none ${className}`}
      aria-hidden="true"
      style={{ width: '100%', height: '100%' }}
    />
  );
}

// CSS-based fallback for reduced motion / no canvas support
export function AtmosphericBackgroundCSS({ className = '' }) {
  return (
    <div
      className={`fixed inset-0 -z-10 pointer-events-none bg-gradient-aurora ${className}`}
      aria-hidden="true"
    />
  );
}

// Noise texture overlay for subtle texture
export function NoiseOverlay({ className = '', opacity = 0.03 }) {
  return (
    <div
      className={`fixed inset-0 -z-10 pointer-events-none ${className}`}
      aria-hidden="true"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        opacity,
        mixBlendMode: 'multiply',
      }}
    />
  );
}

// Floating winter particles (snowflakes, pine needles) - respects reduced motion
export function FloatingParticles({ className = '', count = 20, reducedMotion = false }) {
  const particlesRef = useRef([]);

  useEffect(() => {
    if (reducedMotion) return;
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 4 + Math.random() * 8,
      speed: 0.5 + Math.random() * 1.5,
      drift: -0.5 + Math.random(),
      opacity: 0.15 + Math.random() * 0.25,
      type: Math.random() > 0.5 ? 'snow' : 'pine',
      rotation: Math.random() * 360,
      rotationSpeed: -1 + Math.random() * 2,
    }));
  }, [count, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className={`fixed inset-0 -z-10 pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {particlesRef.current.map((p, i) => (
        <Particle key={i} {...p} />
      ))}
    </div>
  );
}

function Particle({ x, y, size, speed, drift, opacity, type, rotation, rotationSpeed }) {
  const [pos, setPos] = useState({ x, y, rotation });

  useEffect(() => {
    let animationId;
    const animate = () => {
      setPos(prev => ({
        x: (prev.x + drift * 0.01 + Math.sin(Date.now() * 0.0005) * 0.001),
        y: (prev.y - speed * 0.001) % 1.1,
        rotation: prev.rotation + rotationSpeed * 0.5,
      }));
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, [drift, speed, rotationSpeed]);

  const wrappedY = pos.y < 0 ? 1.05 : pos.y;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${pos.x * 100}%`,
        top: `${wrappedY * 100}%`,
        width: size,
        height: size,
        opacity,
        transform: `rotate(${pos.rotation}deg)`,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {type === 'snow' ? (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '100%', height: '100%', color: '#94A3B8' }}>
          <path d="M12 2l1 5h5l-4 3 1 5-5-3-5 3 1-5-4-3 5-1z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '100%', height: '100%', color: '#047857' }}>
          <path d="M12 2L11 5H8l-3 3 2 3L5 16l7-1 3 7 3-7 2-3-3-3h-3z" />
        </svg>
      )}
    </div>
  );
}