'use client';

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PageMotion() {
  const progressRef = useRef(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const progress = progressRef.current;
    let frame = 0;

    const updateProgress = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const amount = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
        frame = 0;
      });
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-enter]').forEach((element) => {
        const direction = element.dataset.enter;
        const from = { autoAlpha: 0 };

        if (!reducedMotion) from.filter = 'blur(6px)';

        if (!reducedMotion) {
          if (direction === 'left') from.x = -32;
          else if (direction === 'right') from.x = 32;
          else if (direction === 'scale') from.scale = 0.96;
          else if (direction === 'mask') {
            from.y = 24;
            from.clipPath = 'inset(0 0 100% 0)';
          } else from.y = 38;
        }

        gsap.fromTo(
          element,
          from,
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            filter: reducedMotion ? 'none' : 'blur(0px)',
            clipPath: 'inset(0 0 0% 0)',
            duration: reducedMotion ? 0.4 : 1.05,
            ease: reducedMotion ? 'power1.out' : 'power3.out',
            clearProps: 'filter,clipPath',
            immediateRender: false,
            scrollTrigger: {
              trigger: element,
              start: 'top 89%',
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray('[data-stagger]').forEach((group) => {
        const children = Array.from(group.children);
        if (!children.length) return;

        gsap.fromTo(
          children,
          reducedMotion
            ? { autoAlpha: 0 }
            : { autoAlpha: 0, y: 34, rotateX: 2, transformOrigin: 'top center' },
          {
            autoAlpha: 1,
            ...(reducedMotion ? {} : { y: 0, rotateX: 0 }),
            stagger: reducedMotion ? 0.04 : Number(group.dataset.stagger) || 0.12,
            duration: reducedMotion ? 0.4 : 0.9,
            ease: reducedMotion ? 'power1.out' : 'power3.out',
            clearProps: 'transform',
            immediateRender: false,
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });
    });

    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      context.revert();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(refreshFrame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [pathname]);

  return (
    <div
      ref={progressRef}
      className="page-scroll-progress"
      aria-hidden="true"
    />
  );
}
