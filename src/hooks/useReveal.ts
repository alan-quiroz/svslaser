import { useEffect, useRef, useState } from 'react';

/**
 * Attaches the reveal-on-scroll behaviour to a section wrapper.
 * Respects prefers-reduced-motion via CSS (`.reveal` is disabled there).
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(options?: { desktopThreshold?: number }) {
  const desktopThreshold = options?.desktopThreshold;
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      {
        threshold:
          desktopThreshold !== undefined &&
          window.matchMedia('(min-width: 1024px)').matches
            ? desktopThreshold
            : 0.15,
        rootMargin: '0px 0px -40px 0px',
      },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [desktopThreshold]);

  return { ref, className: visible ? 'reveal reveal-visible' : 'reveal' };
}
