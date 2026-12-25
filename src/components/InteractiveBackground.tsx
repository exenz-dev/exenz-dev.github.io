import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface GridNode {
  baseX: number;
  baseY: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  energy: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

type IntensityMode = 'subtle' | 'balanced' | 'expressive';

/**
 * Reversible intensity switch:
 * - 'subtle': calm, reading-first background reaction
 * - 'balanced' (default): golden midpoint between subtle and expressive
 * - 'expressive': stronger original magnetic grid & glow
 */
const ACTIVE_INTENSITY: IntensityMode = 'balanced';

const INTENSITY_PRESETS = {
  subtle: {
    haloRadius: 300,
    haloDark: 0.045,
    haloLight: 0.03,
    influenceRadius: 175,
    ambientDrift: 0.7,
    pushStrength: 9,
    ripplePush: 8,
    rippleRingDark: 0.15,
    rippleRingLight: 0.11,
    edgeDark: 0.15,
    edgeLight: 0.12,
    spokeRadius: 96,
    spokeDark: 0.11,
    spokeLight: 0.08,
    dotBaseDark: 0.09,
    dotBaseLight: 0.09,
    dotBoostDark: 0.38,
    dotBoostLight: 0.35,
    dotBaseRadius: 1.05,
    dotBoostRadius: 1.0,
    crosshairThreshold: 0.72,
    crosshairArm: 3.2,
    crosshairDark: 0.45,
    crosshairLight: 0.38,
  },
  balanced: {
    haloRadius: 330,
    haloDark: 0.065,
    haloLight: 0.042,
    influenceRadius: 195,
    ambientDrift: 1.0,
    pushStrength: 13,
    ripplePush: 12,
    rippleRingDark: 0.21,
    rippleRingLight: 0.16,
    edgeDark: 0.22,
    edgeLight: 0.18,
    spokeRadius: 108,
    spokeDark: 0.16,
    spokeLight: 0.12,
    dotBaseDark: 0.115,
    dotBaseLight: 0.11,
    dotBoostDark: 0.55,
    dotBoostLight: 0.5,
    dotBaseRadius: 1.1,
    dotBoostRadius: 1.3,
    crosshairThreshold: 0.67,
    crosshairArm: 3.8,
    crosshairDark: 0.65,
    crosshairLight: 0.55,
  },
  expressive: {
    haloRadius: 360,
    haloDark: 0.085,
    haloLight: 0.055,
    influenceRadius: 215,
    ambientDrift: 1.4,
    pushStrength: 17,
    ripplePush: 16,
    rippleRingDark: 0.28,
    rippleRingLight: 0.22,
    edgeDark: 0.3,
    edgeLight: 0.24,
    spokeRadius: 118,
    spokeDark: 0.22,
    spokeLight: 0.16,
    dotBaseDark: 0.14,
    dotBaseLight: 0.13,
    dotBoostDark: 0.72,
    dotBoostLight: 0.68,
    dotBaseRadius: 1.15,
    dotBoostRadius: 1.6,
    crosshairThreshold: 0.62,
    crosshairArm: 4.5,
    crosshairDark: 0.9,
    crosshairLight: 0.75,
  },
} as const;

export function InteractiveBackground({
  intensity = ACTIVE_INTENSITY,
}: {
  intensity?: IntensityMode;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const redrawStaticRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawStaticRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cfg = INTENSITY_PRESETS[intensity];
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let spacing = 46;
    let nodes: GridNode[] = [];
    const ripples: Ripple[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
      presence: 0,
    };

    const getPaletteRgb = () => {
      const isCobalt = document.documentElement.getAttribute('data-palette') === 'cobalt';
      const isDark = themeRef.current === 'dark';
      if (isCobalt) {
        return isDark
          ? { dot: '228, 228, 231', accent: '59, 130, 246' }
          : { dot: '24, 24, 27', accent: '37, 99, 235' };
      }
      return isDark
        ? { dot: '255, 255, 255', accent: '255, 255, 255' }
        : { dot: '9, 9, 11', accent: '9, 9, 11' };
    };

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spacing = width < 640 ? 52 : 44;
      cols = Math.ceil(width / spacing) + 2;
      rows = Math.ceil(height / spacing) + 2;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          nodes.push({
            baseX: offsetX + c * spacing,
            baseY: offsetY + r * spacing,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            energy: 0,
          });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const { dot } = getPaletteRgb();
      const baseAlpha = themeRef.current === 'dark' ? cfg.dotBaseDark : cfg.dotBaseLight;
      ctx.fillStyle = `rgba(${dot}, ${baseAlpha})`;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.baseX, n.baseY, cfg.dotBaseRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (!pointer.active) {
        pointer.smoothX = e.clientX;
        pointer.smoothY = e.clientY;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion || e.pointerType === 'touch') return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: Math.min(Math.max(width, height) * 0.36, 380),
        alpha: 0.65,
      });
      if (ripples.length > 4) ripples.shift();
    };

    buildGrid();

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      if (document.visibilityState === 'hidden') {
        lastTime = now;
        rafId = window.requestAnimationFrame(renderFrame);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const timeSec = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const { dot, accent } = getPaletteRgb();

      const targetPresence = pointer.active ? 1 : 0;
      pointer.presence += (targetPresence - pointer.presence) * Math.min(1, dt * 8);
      if (pointer.active) {
        const follow = Math.min(1, dt * 15);
        pointer.smoothX += (pointer.x - pointer.smoothX) * follow;
        pointer.smoothY += (pointer.y - pointer.smoothY) * follow;
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += dt * 400;
        const progress = rip.radius / rip.maxRadius;
        rip.alpha = Math.max(0, (1 - progress) * (1 - progress) * 0.6);
        if (progress >= 1) {
          ripples.splice(i, 1);
        }
      }

      // 1. Soft interactive radial aura following pointer
      if (pointer.presence > 0.01) {
        const halo = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          cfg.haloRadius
        );
        const peak = (isDark ? cfg.haloDark : cfg.haloLight) * pointer.presence;
        halo.addColorStop(0, `rgba(${accent}, ${peak})`);
        halo.addColorStop(0.45, `rgba(${accent}, ${peak * 0.32})`);
        halo.addColorStop(1, `rgba(${accent}, 0)`);
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Update spring physics & energy for lattice nodes
      const influenceRadius = cfg.influenceRadius;
      const springK = 140;
      const damping = 13;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let targetOx =
          Math.sin(timeSec * 0.65 + n.baseX * 0.012 + n.baseY * 0.012) * cfg.ambientDrift;
        let targetOy =
          Math.cos(timeSec * 0.6 + n.baseY * 0.012 - n.baseX * 0.01) * cfg.ambientDrift;
        let energy = 0;

        if (pointer.presence > 0.01) {
          const dx = n.baseX - pointer.smoothX;
          const dy = n.baseY - pointer.smoothY;
          const distSq = dx * dx + dy * dy;
          if (distSq < influenceRadius * influenceRadius && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const t = 1 - dist / influenceRadius;
            const ease = t * t * (3 - 2 * t) * pointer.presence;
            const push = ease * cfg.pushStrength;
            targetOx += (dx / dist) * push;
            targetOy += (dy / dist) * push;
            energy = Math.max(energy, ease);
          }
        }

        for (let r = 0; r < ripples.length; r++) {
          const rip = ripples[r];
          const dx = n.baseX - rip.x;
          const dy = n.baseY - rip.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const band = 48;
          const delta = Math.abs(dist - rip.radius);
          if (delta < band && dist > 0.001) {
            const wave = (1 - delta / band) * rip.alpha;
            targetOx += (dx / dist) * wave * cfg.ripplePush;
            targetOy += (dy / dist) * wave * cfg.ripplePush;
            energy = Math.max(energy, wave * 0.9);
          }
        }

        const ax = (targetOx - n.ox) * springK - n.vx * damping;
        const ay = (targetOy - n.oy) * springK - n.vy * damping;
        n.vx += ax * dt;
        n.vy += ay * dt;
        n.ox += n.vx * dt;
        n.oy += n.vy * dt;
        n.energy += (energy - n.energy) * Math.min(1, dt * 13);
      }

      // 3. Draw hairline connecting vectors between energized neighbors
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const n = nodes[idx];
          if (n.energy < 0.05) continue;

          const x1 = n.baseX + n.ox;
          const y1 = n.baseY + n.oy;

          if (c + 1 < cols) {
            const nr = nodes[idx + 1];
            const pairEnergy = Math.max(n.energy, nr.energy);
            if (pairEnergy > 0.06) {
              const alpha = pairEnergy * (isDark ? cfg.edgeDark : cfg.edgeLight);
              ctx.strokeStyle = `rgba(${accent}, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(nr.baseX + nr.ox, nr.baseY + nr.oy);
              ctx.stroke();
            }
          }

          if (r + 1 < rows) {
            const nb = nodes[idx + cols];
            const pairEnergy = Math.max(n.energy, nb.energy);
            if (pairEnergy > 0.06) {
              const alpha = pairEnergy * (isDark ? cfg.edgeDark : cfg.edgeLight);
              ctx.strokeStyle = `rgba(${accent}, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(nb.baseX + nb.ox, nb.baseY + nb.oy);
              ctx.stroke();
            }
          }

          if (pointer.presence > 0.05 && n.energy > 0.48) {
            const dx = x1 - pointer.smoothX;
            const dy = y1 - pointer.smoothY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < cfg.spokeRadius) {
              const spokeAlpha =
                (1 - dist / cfg.spokeRadius) *
                pointer.presence *
                (isDark ? cfg.spokeDark : cfg.spokeLight);
              ctx.strokeStyle = `rgba(${accent}, ${spokeAlpha})`;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(pointer.smoothX, pointer.smoothY);
              ctx.stroke();
            }
          }
        }
      }

      // 4. Draw subtle click shockwave ring outlines
      for (let r = 0; r < ripples.length; r++) {
        const rip = ripples[r];
        ctx.strokeStyle = `rgba(${accent}, ${rip.alpha * (isDark ? cfg.rippleRingDark : cfg.rippleRingLight)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Draw lattice precision dots & micro-crosshairs
      const baseAlpha = isDark ? cfg.dotBaseDark : cfg.dotBaseLight;
      const boostAlpha = isDark ? cfg.dotBoostDark : cfg.dotBoostLight;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const x = n.baseX + n.ox;
        const y = n.baseY + n.oy;
        const e = n.energy;

        const radius = cfg.dotBaseRadius + e * cfg.dotBoostRadius;
        const alpha = Math.min(0.8, baseAlpha + e * boostAlpha);
        ctx.fillStyle = `rgba(${e > 0.25 ? accent : dot}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (e > cfg.crosshairThreshold) {
          const ratio = (e - cfg.crosshairThreshold) / (1 - cfg.crosshairThreshold);
          const arm = cfg.crosshairArm * ratio;
          ctx.strokeStyle = `rgba(${accent}, ${ratio * (isDark ? cfg.crosshairDark : cfg.crosshairLight)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.moveTo(x, y - arm);
          ctx.lineTo(x, y + arm);
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startOrStop = () => {
      window.cancelAnimationFrame(rafId);
      if (prefersReducedMotion) {
        redrawStaticRef.current = drawStatic;
        drawStatic();
      } else {
        redrawStaticRef.current = null;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      startOrStop();
    };

    const handleResize = () => {
      buildGrid();
      if (prefersReducedMotion) drawStatic();
    };

    startOrStop();

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      redrawStaticRef.current = null;
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
