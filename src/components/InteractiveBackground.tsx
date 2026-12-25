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

export function InteractiveBackground() {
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
      const baseAlpha = themeRef.current === 'dark' ? 0.13 : 0.12;
      ctx.fillStyle = `rgba(${dot}, ${baseAlpha})`;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.baseX, n.baseY, 1.1, 0, Math.PI * 2);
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
        maxRadius: Math.min(Math.max(width, height) * 0.42, 460),
        alpha: 0.75,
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

      // Smooth pointer tracking
      const targetPresence = pointer.active ? 1 : 0;
      pointer.presence += (targetPresence - pointer.presence) * Math.min(1, dt * 8);
      if (pointer.active) {
        const follow = Math.min(1, dt * 16);
        pointer.smoothX += (pointer.x - pointer.smoothX) * follow;
        pointer.smoothY += (pointer.y - pointer.smoothY) * follow;
      }

      // Advance click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += dt * 440;
        const progress = rip.radius / rip.maxRadius;
        rip.alpha = Math.max(0, (1 - progress) * (1 - progress) * 0.7);
        if (progress >= 1) {
          ripples.splice(i, 1);
        }
      }

      // 1. Soft interactive radial aura following pointer
      if (pointer.presence > 0.01) {
        const haloRadius = 360;
        const halo = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          haloRadius
        );
        const peak = (isDark ? 0.085 : 0.055) * pointer.presence;
        halo.addColorStop(0, `rgba(${accent}, ${peak})`);
        halo.addColorStop(0.45, `rgba(${accent}, ${peak * 0.35})`);
        halo.addColorStop(1, `rgba(${accent}, 0)`);
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Update spring physics & energy for every lattice node
      const influenceRadius = 215;
      const springK = 140;
      const damping = 12;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let targetOx = Math.sin(timeSec * 0.7 + n.baseX * 0.012 + n.baseY * 0.012) * 1.4;
        let targetOy = Math.cos(timeSec * 0.65 + n.baseY * 0.012 - n.baseX * 0.01) * 1.4;
        let energy = 0;

        // Magnetic repulsion / displacement around pointer
        if (pointer.presence > 0.01) {
          const dx = n.baseX - pointer.smoothX;
          const dy = n.baseY - pointer.smoothY;
          const distSq = dx * dx + dy * dy;
          if (distSq < influenceRadius * influenceRadius && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const t = 1 - dist / influenceRadius;
            const ease = t * t * (3 - 2 * t) * pointer.presence;
            const push = ease * 17;
            targetOx += (dx / dist) * push;
            targetOy += (dy / dist) * push;
            energy = Math.max(energy, ease);
          }
        }

        // Click shockwave ripples
        for (let r = 0; r < ripples.length; r++) {
          const rip = ripples[r];
          const dx = n.baseX - rip.x;
          const dy = n.baseY - rip.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const band = 56;
          const delta = Math.abs(dist - rip.radius);
          if (delta < band && dist > 0.001) {
            const wave = (1 - delta / band) * rip.alpha;
            targetOx += (dx / dist) * wave * 16;
            targetOy += (dy / dist) * wave * 16;
            energy = Math.max(energy, wave * 1.15);
          }
        }

        // Spring integration
        const ax = (targetOx - n.ox) * springK - n.vx * damping;
        const ay = (targetOy - n.oy) * springK - n.vy * damping;
        n.vx += ax * dt;
        n.vy += ay * dt;
        n.ox += n.vx * dt;
        n.oy += n.vy * dt;
        n.energy += (energy - n.energy) * Math.min(1, dt * 14);
      }

      // 3. Draw hairline connecting vectors between energized neighbors
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const n = nodes[idx];
          if (n.energy < 0.04) continue;

          const x1 = n.baseX + n.ox;
          const y1 = n.baseY + n.oy;

          // Right neighbor
          if (c + 1 < cols) {
            const nr = nodes[idx + 1];
            const pairEnergy = Math.max(n.energy, nr.energy);
            if (pairEnergy > 0.05) {
              const alpha = pairEnergy * (isDark ? 0.3 : 0.24);
              ctx.strokeStyle = `rgba(${accent}, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(nr.baseX + nr.ox, nr.baseY + nr.oy);
              ctx.stroke();
            }
          }

          // Bottom neighbor
          if (r + 1 < rows) {
            const nb = nodes[idx + cols];
            const pairEnergy = Math.max(n.energy, nb.energy);
            if (pairEnergy > 0.05) {
              const alpha = pairEnergy * (isDark ? 0.3 : 0.24);
              ctx.strokeStyle = `rgba(${accent}, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(nb.baseX + nb.ox, nb.baseY + nb.oy);
              ctx.stroke();
            }
          }

          // Delicate vector spokes toward cursor when close
          if (pointer.presence > 0.05 && n.energy > 0.42) {
            const dx = x1 - pointer.smoothX;
            const dy = y1 - pointer.smoothY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 118) {
              const spokeAlpha = (1 - dist / 118) * pointer.presence * (isDark ? 0.22 : 0.16);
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
        ctx.strokeStyle = `rgba(${accent}, ${rip.alpha * (isDark ? 0.28 : 0.22)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Draw lattice precision dots & micro-crosshairs
      const baseAlpha = isDark ? 0.14 : 0.13;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const x = n.baseX + n.ox;
        const y = n.baseY + n.oy;
        const e = n.energy;

        const radius = 1.15 + e * 1.6;
        const alpha = Math.min(0.9, baseAlpha + e * (isDark ? 0.72 : 0.68));
        ctx.fillStyle = `rgba(${e > 0.2 ? accent : dot}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp miniature architectural crosshair on peak-activated nodes
        if (e > 0.62) {
          const arm = 4.5 * ((e - 0.62) / 0.38);
          ctx.strokeStyle = `rgba(${accent}, ${(e - 0.62) * (isDark ? 0.9 : 0.75)})`;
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
