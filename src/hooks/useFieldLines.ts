import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  speed: number;
  offset: number;
  lineWidth: number;
  alpha: number;
  brightAlpha: number;
}

export function useFieldLines(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const rafIdRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 12 : 20;
    const HOVER_RADIUS = isMobile ? 100 : 150;
    const BG_COLOR = '#00152D';
    const LINE_R = 43;
    const LINE_G = 127;
    const LINE_B = 255;

    const waveAmp = (x: number, width: number, height: number) => {
      const t = x / width;
      return height * 0.16 * Math.sin(Math.PI * t);
    };

    const createParticle = (width: number, height: number): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: 0.2 + Math.random() * 0.3,
      offset: Math.random() * Math.PI * 2,
      lineWidth: 0.5 + Math.random() * 1.5,
      alpha: 0.08 + Math.random() * 0.12,
      brightAlpha: 0.35 + Math.random() * 0.25,
    });

    const init = () => {
      const w = canvas.width;
      const h = canvas.height;
      particlesRef.current = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particlesRef.current.push(createParticle(w, h));
      }
    };

    const draw = () => {
      if (!ctx) return;
      const width = canvas.width;
      const height = canvas.height;

      ctx.fillStyle = BG_COLOR;
      ctx.fillRect(0, 0, width, height);

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        const amp = waveAmp(p.x, width, height);
        const baseY = height * 0.5;

        p.x += p.speed;
        p.y = baseY + Math.sin(p.x * 0.008 + p.offset) * amp;

        if (p.x > width) {
          p.x = 0;
        }

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let currentAlpha: number;
        let isHovered = false;
        let hoverIntensity = 0;

        if (dist < HOVER_RADIUS) {
          isHovered = true;
          hoverIntensity = 1 - dist / HOVER_RADIUS;
          currentAlpha = p.brightAlpha * hoverIntensity;
        } else {
          currentAlpha = p.alpha;
        }

        const color = `rgba(${LINE_R}, ${LINE_G}, ${LINE_B}, ${currentAlpha})`;

        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.bezierCurveTo(
          p.x - 40,
          p.y - Math.sin((p.x - 40) * 0.008 + p.offset) * amp * 0.5,
          p.x - 80,
          baseY + Math.sin((p.x - 80) * 0.008 + p.offset) * amp * 0.3,
          p.x - 120,
          baseY + Math.sin((p.x - 120) * 0.008 + p.offset) * amp
        );
        ctx.strokeStyle = color;
        ctx.lineWidth = isHovered ? p.lineWidth * 1.8 : p.lineWidth;
        ctx.stroke();
      }

      rafIdRef.current = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    handleResize();
    init();
    draw();

    return () => {
      cancelAnimationFrame(rafIdRef.current);
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [canvasRef]);
}
