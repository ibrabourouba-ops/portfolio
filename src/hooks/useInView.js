import { useEffect, useRef, useState } from "react";

/**
 * Returns [ref, isInView] — isInView becomes true once and stays true
 * after the element first enters the viewport.
 * @param {Object} options IntersectionObserver options
 */
export function useInView(options = { threshold: 0.3 }) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || isInView) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, isInView];
}
