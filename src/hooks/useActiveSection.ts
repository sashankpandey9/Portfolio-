import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibleRatios = new Map<string, number>();

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });

          let bestId = activeId;
          let bestRatio = 0;
          visibleRatios.forEach((ratio, key) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = key;
            }
          });

          if (bestRatio > 0) {
            setActiveId(bestId);
          }
        },
        {
          rootMargin: '-20% 0px -55% 0px',
          threshold: [0, 0.15, 0.35, 0.6],
        },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [sectionIds]);

  return activeId;
}
