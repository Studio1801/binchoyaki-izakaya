import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { isFirstSavedView } from '@/lib/boot';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
  duration?: number;
  once?: boolean;
}

export function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  duration = 0.8,
  once = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: '-10% 0px' });
  const reduceMotion = useReducedMotion();

  const getDirectionOffset = () => {
    switch (direction) {
      case 'up':
        return { y: 40, x: 0 };
      case 'down':
        return { y: -40, x: 0 };
      case 'left':
        return { x: 40, y: 0 };
      case 'right':
        return { x: -40, y: 0 };
      case 'none':
        return { x: 0, y: 0 };
    }
  };

  const offset = reduceMotion ? { x: 0, y: 0 } : getDirectionOffset();

  // On a saved page the visitor already sees this block. If it is on screen, keep it shown.
  // If it is further down the page, hide it instantly (off screen) so it still fades in when scrolled to.
  const [saved] = useState(isFirstSavedView);
  const [phase, setPhase] = useState<'shown' | 'hidden-now' | 'normal'>(saved ? 'shown' : 'normal');
  useLayoutEffect(() => {
    if (!saved || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    if (!(r.top < vh * 0.9 && r.bottom > vh * 0.1)) setPhase('hidden-now');
  }, [saved]);
  const visible = { opacity: 1, x: 0, y: 0 };
  const hidden = { opacity: 0, ...offset };

  return (
    <motion.div
      ref={ref}
      initial={saved || reduceMotion ? false : hidden}
      animate={phase === 'shown' || isInView ? visible : hidden}
      transition={{
        duration: reduceMotion || (phase === 'hidden-now' && !isInView) ? 0 : duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98], // cubic-bezier ease-out
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
