"use client";

import { useEffect, useRef } from "react";
import { isHistoryNavigation } from "@/app/lib/historyNavigation";

interface MetricValueProps {
  value: string;
  delay?: number;
}

const DURATION = 1200;

function parseValue(value: string) {
  const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  if (!match) return null;
  return { prefix: match[1], target: Number(match[2].replace(/,/g, "")), suffix: match[3], grouped: match[2].includes(",") }
}

export default function MetricValue({ value, delay = 0 }: MetricValueProps) {

  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const parsed = parseValue(value);
    if (!element || !parsed) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyInView = element.getBoundingClientRect().top < window.innerHeight * 0.9;
    if (prefersReducedMotion || alreadyInView || isHistoryNavigation()) return;

    const format = (n: number) => `${parsed.prefix}${parsed.grouped ? n.toLocaleString("en-US") : n}${parsed.suffix}`;
    let frame = 0;
    let timeout = 0;

    element.textContent = format(0);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      timeout = window.setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = format(Math.round(parsed.target * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      }, delay);
    }, { rootMargin: "0px 0px -15% 0px" });

    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
      element.textContent = value;
    }
  }, [value, delay]);

  return (
    <>
      <span ref={ref} aria-hidden="true">{value}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}
