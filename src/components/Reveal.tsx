import { ReactNode, useEffect, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'none';
};

/**
 * Gentle scroll reveal, transition-based so staggered delays never flash.
 *
 * Before the element is seen it sits at opacity 0, offset 16px; when the
 * observer fires it transitions to fully visible over 0.6s ease-out, after
 * `delay` ms. The delay is a *transition* delay, so during the wait the
 * element stays invisible, it never blinks out after appearing, which is
 * what the old animation + fill-mode version did on staggered cards.
 * Reduced motion: shown immediately, no transition. No
 * IntersectionObserver (very old browser): shown immediately, so content
 * can never be stuck hidden.
 */
export default function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: RevealProps) {
  const [shown, setShown] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useReveal<HTMLDivElement>(() => setShown(true));

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      setReduced(true);
    }
  }, []);

  const offset =
    direction === 'left'
      ? 'translateX(-16px)'
      : direction === 'right'
        ? 'translateX(16px)'
        : direction === 'none'
          ? 'none'
          : 'translateY(22px)';

  return (
    <div
      ref={ref}
      className={className}
      style={
        reduced
          ? undefined
          : {
              opacity: shown ? 1 : 0,
              transform: shown || offset === 'none' ? undefined : offset,
              transition: 'opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: `${delay}ms`,
            }
      }
    >
      {children}
    </div>
  );
}
