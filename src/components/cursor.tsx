"use client";

import { useRef, useState, useEffect } from "react";

export function Cursor() {
  const cur = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      if (hidden) setHidden(false);
      if (cur.current) {
        cur.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!cur.current) return;
      const isInteractive =
        t.closest &&
        t.closest("a, button, [data-hover], .bucket-row, .work-tile");
      cur.current.classList.toggle("hover", !!isInteractive);
    };
    const onLeave = () => setHidden(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [hidden]);

  return (
    <div
      ref={cur}
      className="cursor"
      style={{ opacity: hidden ? 0 : 1 }}
    />
  );
}
