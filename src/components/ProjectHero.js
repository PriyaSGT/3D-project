'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';

const PERSPECTIVE = 1000;
const ROOM_TILT = 3;
const DRIFT_SCALE = 1.08;

export default function ProjectHero({ src, alt, children }) {
  const heroRef = useRef(null);
  const mediaRef = useRef(null);
  const dimRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const media = mediaRef.current;
    const dim = dimRef.current;
    if (!hero || !media || !dim) return;

    let onMove;

    const ctx = gsap.context(() => {
      gsap.set(media, { transformPerspective: PERSPECTIVE, transformOrigin: '50% 50%' });

      const startIdle = () => {
        gsap.to(media, {
          scale: DRIFT_SCALE,
          duration: 16,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });

        const rotY = gsap.quickTo(media, 'rotationY', { duration: 1, ease: 'power3.out' });
        const rotX = gsap.quickTo(media, 'rotationX', { duration: 1, ease: 'power3.out' });

        onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          rotY(nx * ROOM_TILT * 2);
          rotX(-ny * ROOM_TILT * 2);
        };
        hero.addEventListener('mousemove', onMove);
      };

      // Arrival: black se fade-in, image depth (z: -600) se aati hai
      gsap
        .timeline({ defaults: { ease: 'none' }, onComplete: startIdle })
        .fromTo(dim, { opacity: 1 }, { opacity: 0, duration: 1.2, ease: 'power2.out' }, 0)
        .fromTo(
          media,
          { z: -600, scale: 1.15, filter: 'blur(16px)' },
          { z: 0, scale: 1, filter: 'blur(0px)', duration: 2, ease: 'power3.out' },
          0
        )
        .fromTo(
          '.hero-ui',
          { y: 30, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' },
          1.2
        );
    }, heroRef);

    return () => {
      if (onMove) hero.removeEventListener('mousemove', onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={heroRef} className="relative h-svh w-full overflow-hidden bg-black text-white">
      <div ref={mediaRef} className="absolute -inset-[6%] will-change-transform">
        <Image src={src} alt={alt} fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30" />
      {children}
      {/* Arrival dim: WorkSection ke black se match karta hai */}
      <div ref={dimRef} className="pointer-events-none absolute inset-0 z-50 bg-black" />
    </section>
  );
}