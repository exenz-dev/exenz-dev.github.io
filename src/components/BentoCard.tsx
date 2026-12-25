import { useRef, type PointerEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from 'framer-motion';

interface BentoCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  className?: string;
  spotlight?: boolean;
  tilt?: boolean;
  accentRim?: boolean;
}

export function BentoCard({
  children,
  className = '',
  spotlight = true,
  tilt = true,
  accentRim = false,
  onPointerEnter,
  onPointerMove,
  onPointerLeave,
  ...rest
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawSpotlightOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 400, damping: 28, mass: 0.2 });
  const rotateY = useSpring(rawRotateY, { stiffness: 400, damping: 28, mass: 0.2 });
  const spotlightOpacity = useSpring(rawSpotlightOpacity, { stiffness: 280, damping: 30 });

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, var(--accent-spotlight), transparent 68%)`;
  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, var(--border-hover), transparent 72%)`;

  const updatePointerEffect = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === 'touch' || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);
    rawSpotlightOpacity.set(1);

    if (tilt) {
      const normalizedX = Math.max(-1, Math.min(1, (x / rect.width - 0.5) * 2));
      const normalizedY = Math.max(-1, Math.min(1, (y / rect.height - 0.5) * 2));
      rawRotateX.set(-normalizedY * 3);
      rawRotateY.set(normalizedX * 3);
    }
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    onPointerEnter?.(event);
    updatePointerEffect(event);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    updatePointerEffect(event);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    rawSpotlightOpacity.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        !prefersReducedMotion && tilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`group relative overflow-hidden rounded-3xl bento-glass transition-[border-color,box-shadow] duration-200 ${
        accentRim
          ? 'border-[var(--accent)]/40 hover:border-[var(--accent)]/70'
          : 'hover:border-[var(--border-hover)]'
      } ${className}`}
      {...rest}
    >
      {/* Pointer-tracked cobalt surface spotlight */}
      {spotlight && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            opacity: spotlightOpacity,
            background: spotlightBg,
          }}
        />
      )}

      {/* Subtle border highlight following pointer */}
      {spotlight && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-3xl p-[1px]"
          style={{
            opacity: spotlightOpacity,
            background: borderGlow,
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
