import { useLayoutEffect, useRef, useState } from 'react';

export const CANVAS_W = 640;
export const CANVAS_H = 400;

/**
 * Renders children on a fixed 640×400 canvas and scales it to the container's
 * width, so the illustrated previews keep exact proportions at any size.
 */
export default function ScaleBox({ children, className = '' }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setScale(el.clientWidth / CANVAS_W);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative aspect-[16/10] w-full overflow-hidden ${className}`}>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
