'use client';

import { useEffect, useRef } from 'react';
import { isHistoryNavigation } from '@/app/lib/historyNavigation';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  as?: 'article' | 'div';
}

export default function ScrollReveal({ children, className = '', as = 'article' }: ScrollRevealProps) {

  const Tag: React.ElementType = as;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyInView = element.getBoundingClientRect().top < window.innerHeight * 0.9;
    if (prefersReducedMotion || alreadyInView || isHistoryNavigation()) return;

    element.dataset.reveal = 'pending';

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.dataset.reveal = 'revealed';
        observer.disconnect();
      }
    }, { rootMargin: '100000px 0px -15% 0px' });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
