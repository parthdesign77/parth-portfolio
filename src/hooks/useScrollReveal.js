import { useEffect, useRef, useState } from "react";

export function useScrollReveal(options = {}) {
  const [isRevealed, setIsRevealed] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsRevealed(true);
        if (options.once !== false) {
          observer.unobserve(currentElement);
        }
      } else if (options.once === false) {
        setIsRevealed(false);
      }
    }, {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || "0px 0px -50px 0px",
      ...options
    });

    observer.observe(currentElement);

    return () => {
      if (currentElement && options.once !== false) {
        try {
          observer.unobserve(currentElement);
        } catch (e) {
          // Silent cleanup
        }
      }
    };
  }, [options]);

  return [elementRef, isRevealed];
}
