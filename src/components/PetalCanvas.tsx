import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';

export interface PetalCanvasHandle {
  triggerBurst: (originX: number, originY: number) => void;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmplitude: number;
  opacity: number;
  color: string;
  accentColor: string;
  isBurst: boolean;
  life: number;
  maxLife: number;
  shape: 'rose' | 'leaf' | 'gold';
}

const AMBIENT_PALETTE: Array<{
  color: string;
  accent: string;
  shape: Petal['shape'];
}> = [
  { color: 'rgba(242, 198, 217, 0.78)', accent: 'rgba(222, 150, 185, 0.55)', shape: 'rose' },
  { color: 'rgba(218, 148, 184, 0.68)', accent: 'rgba(194, 107, 154, 0.45)', shape: 'rose' },
  { color: 'rgba(253, 244, 248, 0.85)', accent: 'rgba(235, 200, 218, 0.5)', shape: 'rose' },
  { color: 'rgba(197, 160, 89, 0.62)', accent: 'rgba(235, 210, 155, 0.45)', shape: 'gold' },
  { color: 'rgba(226, 178, 203, 0.72)', accent: 'rgba(182, 118, 154, 0.45)', shape: 'leaf' },
];

const BURST_PALETTE: Array<{
  color: string;
  accent: string;
  shape: Petal['shape'];
}> = [
  { color: 'rgba(232, 162, 196, 0.92)', accent: 'rgba(194, 107, 154, 0.65)', shape: 'rose' },
  { color: 'rgba(247, 210, 226, 0.94)', accent: 'rgba(222, 160, 190, 0.6)', shape: 'rose' },
  { color: 'rgba(197, 160, 89, 0.85)', accent: 'rgba(245, 224, 172, 0.6)', shape: 'gold' },
  { color: 'rgba(194, 107, 154, 0.8)', accent: 'rgba(125, 58, 98, 0.5)', shape: 'rose' },
  { color: 'rgba(255, 248, 251, 0.94)', accent: 'rgba(232, 194, 214, 0.55)', shape: 'leaf' },
];

function createAmbientPetal(width: number, height: number, randomY: boolean): Petal {
  const swatch =
    AMBIENT_PALETTE[Math.floor(Math.random() * AMBIENT_PALETTE.length)];
  const size = swatch.shape === 'gold'
    ? 4.5 + Math.random() * 4.5
    : 6.5 + Math.random() * 7.5;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20 - Math.random() * 80,
    vx: (Math.random() - 0.5) * 0.35,
    vy: 0.45 + Math.random() * 0.7,
    size,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.02,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.012 + Math.random() * 0.018,
    swayAmplitude: 0.35 + Math.random() * 0.75,
    opacity: 0.5 + Math.random() * 0.42,
    color: swatch.color,
    accentColor: swatch.accent,
    isBurst: false,
    life: 0,
    maxLife: Infinity,
    shape: swatch.shape,
  };
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Petal) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  const fadeFactor = p.isBurst
    ? Math.max(0, 1 - p.life / p.maxLife)
    : 1;
  ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity * fadeFactor));

  const s = p.size;

  if (p.shape === 'gold') {
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.8);
    ctx.quadraticCurveTo(s * 0.65, -s * 0.1, 0, s * 0.85);
    ctx.quadraticCurveTo(-s * 0.65, -s * 0.1, 0, -s * 0.8);
    ctx.closePath();
    ctx.fillStyle = p.color;
    ctx.fill();
  } else if (p.shape === 'leaf') {
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.7, -s * 0.4, s * 0.6, s * 0.5, 0, s);
    ctx.bezierCurveTo(-s * 0.6, s * 0.5, -s * 0.7, -s * 0.4, 0, -s);
    ctx.closePath();
    ctx.fillStyle = p.color;
    ctx.fill();
  } else {
    // Organic heart-tipped rose petal
    ctx.beginPath();
    ctx.moveTo(0, s * 0.85);
    ctx.bezierCurveTo(s * 0.95, s * 0.35, s * 0.95, -s * 0.7, s * 0.18, -s * 0.85);
    ctx.quadraticCurveTo(0, -s * 0.55, -s * 0.18, -s * 0.85);
    ctx.bezierCurveTo(-s * 0.95, -s * 0.7, -s * 0.95, s * 0.35, 0, s * 0.85);
    ctx.closePath();

    const grad = ctx.createRadialGradient(0, -s * 0.2, s * 0.1, 0, 0, s);
    grad.addColorStop(0, p.color);
    grad.addColorStop(1, p.accentColor);
    ctx.fillStyle = grad;
    ctx.fill();
  }

  ctx.restore();
}

export const PetalCanvas = forwardRef<PetalCanvasHandle>(
  function PetalCanvas(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const petalsRef = useRef<Petal[]>([]);
    const reducedMotionRef = useRef(false);

    useImperativeHandle(ref, () => ({
      triggerBurst(originX: number, originY: number) {
        if (reducedMotionRef.current) return;
        const count = 48;
        for (let i = 0; i < count; i++) {
          const angle =
            (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.32;
          const speed = 2.6 + Math.random() * 5.8;
          const swatch =
            BURST_PALETTE[Math.floor(Math.random() * BURST_PALETTE.length)];
          petalsRef.current.push({
            x: originX + (Math.random() - 0.5) * 18,
            y: originY + (Math.random() - 0.5) * 18,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.6,
            size:
              swatch.shape === 'gold'
                ? 5 + Math.random() * 4.5
                : 7 + Math.random() * 8,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.08,
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 0.025 + Math.random() * 0.025,
            swayAmplitude: 0.6 + Math.random() * 0.9,
            opacity: 0.9,
            color: swatch.color,
            accentColor: swatch.accent,
            isBurst: true,
            life: 0,
            maxLife: 135 + Math.random() * 65,
            shape: swatch.shape,
          });
        }
      },
    }));

    useEffect(() => {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      reducedMotionRef.current = mediaQuery.matches;

      const canvas = canvasRef.current;
      if (!canvas || reducedMotionRef.current) {
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = window.innerWidth;
      let height = window.innerHeight;
      let animationFrameId = 0;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();

      const ambientCount = width < 768 ? 16 : 26;
      petalsRef.current = Array.from({ length: ambientCount }, () =>
        createAmbientPetal(width, height, true),
      );

      let lastTime = performance.now();

      const tick = (now: number) => {
        if (document.hidden) {
          lastTime = now;
          animationFrameId = requestAnimationFrame(tick);
          return;
        }

        const dt = Math.min((now - lastTime) / 16.667, 2.2);
        lastTime = now;

        ctx.clearRect(0, 0, width, height);

        const nextPetals: Petal[] = [];

        for (const p of petalsRef.current) {
          p.swayPhase += p.swaySpeed * dt;
          p.rotation += p.rotationSpeed * dt;

          if (p.isBurst) {
            p.life += dt;
            p.vx *= Math.pow(0.978, dt);
            p.vy = p.vy * Math.pow(0.985, dt) + 0.055 * dt;
            p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmplitude) * dt;
            p.y += p.vy * dt;

            if (p.life < p.maxLife && p.y < height + 40) {
              drawPetal(ctx, p);
              nextPetals.push(p);
            }
          } else {
            p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmplitude) * dt;
            p.y += p.vy * dt;

            if (p.y > height + 30) {
              p.y = -24;
              p.x = Math.random() * width;
            }
            if (p.x < -30) p.x = width + 24;
            if (p.x > width + 30) p.x = -24;

            drawPetal(ctx, p);
            nextPetals.push(p);
          }
        }

        petalsRef.current = nextPetals;
        animationFrameId = requestAnimationFrame(tick);
      };

      animationFrameId = requestAnimationFrame(tick);

      const handleMotionChange = (event: MediaQueryListEvent) => {
        reducedMotionRef.current = event.matches;
        if (event.matches) {
          cancelAnimationFrame(animationFrameId);
          ctx.clearRect(0, 0, width, height);
        }
      };

      window.addEventListener('resize', resize);
      mediaQuery.addEventListener('change', handleMotionChange);

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', resize);
        mediaQuery.removeEventListener('change', handleMotionChange);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        data-testid="petal-canvas"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />
    );
  },
);
