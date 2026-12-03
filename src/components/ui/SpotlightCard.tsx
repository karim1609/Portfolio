import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/cn';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Subtle lift on hover */
  lift?: boolean;
  /** Optional accent tint for lighting beam */
  glowColor?: string;
  as?: 'div' | 'article';
  id?: string;
}

/**
 * Interactive "lighting" card: tracks pointer coordinates to cast a smooth
 * luminous radial beam + soft border sheen across the surface.
 */
export function SpotlightCard({
  children,
  className,
  lift = true,
  glowColor = 'rgba(56, 189, 248, 0.16)',
  as = 'div',
  id,
}: SpotlightCardProps) {
  const reduced = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleLeave = () => {
    setPos((prev) => ({ ...prev, active: false }));
  };

  const MotionComp = motion[as];

  return (
    <MotionComp
      id={id}
      ref={cardRef as React.Ref<HTMLDivElement>}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={reduced || !lift ? undefined : { y: -3 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={cn(
        'group/spot relative overflow-hidden rounded-xl border border-line bg-surface shadow-card transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-glow',
        className,
      )}
    >
      {/* Interactive cursor spotlight beam */}
      {!reduced && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: pos.active ? 1 : 0,
            background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, ${glowColor}, rgba(79, 70, 229, 0.05) 42%, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </MotionComp>
  );
}
