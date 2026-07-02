import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particleCount = Math.min(70, Math.floor(window.innerWidth / 22));
    const colors = ['0, 242, 255', '124, 58, 237', '30, 64, 175'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        color: colors[i % colors.length],
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.5)`;
        ctx.fill();

        particles.slice(i + 1).forEach((p2) => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${p.color}, ${0.1 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0B101A]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1525] via-[#0B101A] to-[#0D1525]" />
      <div className="absolute inset-0 animated-grid opacity-20" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1E3A8A]/10 rounded-full blur-[120px] animate-nebula" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00F2FF]/8 rounded-full blur-[110px] animate-nebula" style={{ animationDelay: '4s' }} />
      <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] bg-[#7C3AED]/8 rounded-full blur-[90px] animate-nebula" style={{ animationDelay: '8s' }} />
    </div>
  );
}