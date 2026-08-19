"use client";

import { useEffect, useRef, useState } from "react";

const FRAME_WIDTH = 460;
const FRAME_HEIGHT = 980;

export default function ResponsivePhoneFrame({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const available = el.offsetWidth;
      setScale(Math.min(1, available / FRAME_WIDTH));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="flex w-full justify-center">
      <div
        style={{ width: FRAME_WIDTH * scale, height: FRAME_HEIGHT * scale }}
        className="flex-none"
      >
        <iframe
          src={src}
          title={title}
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          scrolling="no"
          loading="lazy"
          style={{
            border: "none",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        />
      </div>
    </div>
  );
}
