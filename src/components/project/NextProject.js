'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// ---- Tuning knobs ----------------------------------------------------------
const START_INSET = 12; // how "small" the image starts (in % from each side)
const EXIT_TIME = 0.9; // seconds for the fade to black before the page changes
// ---------------------------------------------------------------------------

export default function NextProject({ project }) {
  const router = useRouter();
  const rootRef = useRef(null);
  const dimRef = useRef(null);
  const photoRef = useRef(null);
  const textRef = useRef(null);
  const exitRef = useRef(null); // the exit animation, set inside useGSAP below

  useGSAP(
    (context, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // As you scroll in, the image grows from a small window to full width.
        // `scrub: 1` follows the scrollbar with a 1 second smooth catch-up.
        gsap.fromTo(
          '.next-frame',
          { clipPath: `inset(${START_INSET}% ${START_INSET}% ${START_INSET}% ${START_INSET}% round 12px)` },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'top top', scrub: 1 },
          }
        );

        gsap.from('.next-text > *', {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: rootRef.current, start: 'top 40%', once: true },
        });
      });

      // EXIT: zoom the image in a little and fade to black, then change page.
      // The next page's hero also starts from black, so the cut is invisible.
      // contextSafe() puts these tweens inside this GSAP context, so when the
      // page is hidden or unmounted they are reverted. Without it, pressing the
      // browser Back button could bring this page back still covered in black.
      let busy = false; // stops double clicks starting two exits
      exitRef.current = contextSafe((href) => {
        if (busy) return;
        busy = true;
        router.prefetch(href); // load the next page while we animate

        gsap
          .timeline({ onComplete: () => router.push(href) })
          .to(photoRef.current, { scale: 1.12, duration: EXIT_TIME, ease: 'power2.in' }, 0)
          .to(textRef.current, { autoAlpha: 0, y: -20, duration: 0.4, ease: 'power2.in' }, 0)
          .to(dimRef.current, { opacity: 1, duration: EXIT_TIME, ease: 'power2.in' }, 0);
      });

      return () => {
        exitRef.current = null;
      };
    },
    { scope: rootRef, dependencies: [router] }
  );

  const handleClick = (e) => {
    // Ctrl/Cmd/Shift click: let the browser open a new tab as normal.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const href = `/projects/${project.slug}`;
    if (exitRef.current) exitRef.current(href);
    else router.push(href); // fallback: no animation, just go
  };

  return (
    <section ref={rootRef} className="relative h-svh w-full bg-[#f6f2eb]">
      <Link
        href={`/projects/${project.slug}`}
        onClick={handleClick}
        aria-label={`Next project: ${project.title}`}
        className="group block h-full w-full"
      >
        <div className="next-frame relative h-full w-full overflow-hidden">
          <div ref={photoRef} className="next-photo absolute inset-0 will-change-transform">
            <Image
              src={project.room}
              alt=""
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 bg-black/40 transition-colors duration-500 group-hover:bg-black/30" />

          <div ref={textRef} className="next-text absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <p className="text-xs uppercase tracking-[0.3em] opacity-80">Next project</p>
            <h2 className="mt-4 max-w-4xl text-4xl font-medium leading-[1.05] md:text-7xl">
              {project.title}
            </h2>
            <span className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/10 px-8 py-4 text-xs uppercase tracking-[0.25em] backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-black">
              View project <span aria-hidden>→</span>
            </span>
          </div>
        </div>
      </Link>

      {/* Black overlay used only for the exit transition */}
      <div ref={dimRef} className="pointer-events-none fixed inset-0 z-[100] bg-black opacity-0" />
    </section>
  );
}
