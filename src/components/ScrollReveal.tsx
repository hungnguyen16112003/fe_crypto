"use client";
import { useEffect, useRef, ReactNode, CSSProperties, ElementType } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: "up" | "fade" | "scale" | "left" | "right";
  delay?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
  threshold?: number;
}

export default function ScrollReveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  style,
  as: Tag = "div",
  threshold = 0.12,
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  const variantClass = `reveal-${variant}`;
  const delayClass   = delay > 0 ? `delay-${delay}` : "";
  const allClasses   = [variantClass, delayClass, className].filter(Boolean).join(" ");

  return (
    <Tag ref={ref} className={allClasses} style={style}>
      {children}
    </Tag>
  );
}
