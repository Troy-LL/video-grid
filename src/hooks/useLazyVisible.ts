import { useEffect, useRef, useState } from 'react';

export function useLazyVisible(rootMargin = '200px'): {
  ref: (node: HTMLElement | null) => void;
  isVisible: boolean;
} {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementRef = useRef<HTMLElement | null>(null);

  const ref = (node: HTMLElement | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }
    elementRef.current = node;
    if (!node) {
      return;
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observerRef.current?.disconnect();
            observerRef.current = null;
          }
        }
      },
      { rootMargin, threshold: 0.01 },
    );
    observerRef.current.observe(node);
  };

  useEffect(
    () => () => {
      observerRef.current?.disconnect();
    },
    [],
  );

  return { ref, isVisible };
}