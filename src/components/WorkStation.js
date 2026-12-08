'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '@/lib/projects';
import ProjectInfoCard from '@/components/work/ProjectInfoCard';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

// ---- Tuning knobs ----------------------------------------------------------
const SCROLL_DISTANCE = '+=800%';
const HOLD = 1;
const OUT_SCALE = 1.25;
const IN_SCALE = 1.15;
const IN_BLUR = 10;
const MOVE = 30;

// --- Click pe cinematic entry ---
const PERSPECTIVE = 1000; // chhota = zyada dramatic 3D
const DOLLY_Z = 800; // camera kitna aage jaye (PERSPECTIVE se chhota rakho)
// ---------------------------------------------------------------------------

export default function WorkSection() {
  const router = useRouter();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const counterRef = useRef(null);
  const dimRef = useRef(null); // transition ke time ka black overlay
  const apiRef = useRef(null); // goTo, effect ke andar set hota hai

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let onMove;
    let navigating = false;

    const lockScroll = () => {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    };
    const unlockScroll = () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };

    const ctx = gsap.context((self) => {
      const cards = gsap.utils.toArray('.project-card');
      const medias = gsap.utils.toArray('.card-media');
      const dolly = stage.querySelector('.stage-dolly');

      gsap.set(cards, { opacity: 0 });
      gsap.set(medias, { scale: IN_SCALE, filter: `blur(${IN_BLUR}px)` });
      
      gsap.set('.info-dot', { scale: 0, autoAlpha: 0 });
      gsap.set('.info-line', { strokeDashoffset: 1 });
      gsap.set('.info-panel', { autoAlpha: 0, y: 24 });
      gsap.set('.info-reveal', { autoAlpha: 0, y: 12 });

      const updateActive = () => {
        let active = -1;
        let best = 0;
        cards.forEach((card, i) => {
          const o = Number(gsap.getProperty(card, 'opacity'));
          if (o > 0 && o >= best) {
            best = o;
            active = i;
          }
        });

        cards.forEach((card, i) => {
          const btn = card.querySelector('.card-cta-btn');
          if (!btn) return;
          btn.style.pointerEvents = i === active ? 'auto' : 'none';
          btn.tabIndex = i === active ? 0 : -1;
        });

        if (counterRef.current) {
          counterRef.current.textContent = `${String(Math.max(active, 0) + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
        }
      };
      
      const addInfo = (tl, card, at) => {
  const dot = card.querySelector('.info-dot');
  const line = card.querySelector('.info-line');
  const panel = card.querySelector('.info-panel');
  const texts = card.querySelectorAll('.info-reveal');
  const t = at + 0.5;
  const keep = { immediateRender: false };

  tl.fromTo(dot, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.15, ease: 'back.out(2)', ...keep }, t)
    .fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.25, ease: 'power2.inOut', ...keep }, t + 0.1)
    .fromTo(panel, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power3.out', ...keep }, t + 0.25)
    .fromTo(texts, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.25, stagger: 0.05, ease: 'power3.out', ...keep }, t + 0.35);

  const next = at + 1 + HOLD;
  if (card !== cards[cards.length - 1]) {
    tl.to([dot, panel], { autoAlpha: 0, duration: 0.4, ...keep }, next)
      .to(line, { strokeDashoffset: 1, duration: 0.4, ...keep }, next);
  }
};

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: updateActive,
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: SCROLL_DISTANCE,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        const at = i * (1 + HOLD);
        tl.fromTo(card, { opacity: 0 }, { opacity: 1, duration: 1, immediateRender: false }, at);
        tl.fromTo(
          medias[i],
          { scale: IN_SCALE, filter: `blur(${IN_BLUR}px)` },
          { scale: 1, filter: 'blur(0px)', duration: 1, immediateRender: false },
          '<'
        );

        if (i > 0) {
          tl.fromTo(
            medias[i - 1],
            { scale: 1 },
            { scale: OUT_SCALE, duration: 1, immediateRender: false },
            '<'
          );
        }
        addInfo(tl, card, at);
      });

      tl.to({}, { duration: HOLD }, cards.length * (1 + HOLD) - HOLD);
      updateActive();

      // Cursor parallax
      const layers = gsap.utils.toArray('.card-parallax');
      const xTo = layers.map((el) => gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3.out' }));
      const yTo = layers.map((el) => gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3.out' }));

      onMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        xTo.forEach((fn) => fn(-nx * MOVE));
        yTo.forEach((fn) => fn(-ny * MOVE));
      };
      stage.addEventListener('mousemove', onMove);

      // CINEMATIC EXIT: camera andar kheenchna -> dim/black -> route change.
      // self.add() se bane tweens ctx.revert() me clean ho jate hain.
      self.add('goTo', (href) => {
        if (navigating) return;
        navigating = true;

        router.prefetch(href); // animation ke dauran page preload ho jaye
        lockScroll();

        const dim = dimRef.current;
        const ui = [...stage.querySelectorAll('.card-info'), counterRef.current];

        gsap.set(dolly, { transformPerspective: PERSPECTIVE, transformOrigin: '50% 50%' });

        gsap
          .timeline({
            defaults: { ease: 'none' },
            onComplete: () => router.push(href),
          })
          // a) CTA aur counter fade out
          .to(ui, { autoAlpha: 0, duration: 0.3 }, 0)
          // b) Camera aage (z: 0 -> 800), dheere shuru, end me tez
          .fromTo(
            dolly,
            { z: 0, rotationY: 0, filter: 'blur(0px)' },
            { z: DOLLY_Z, rotationY: 3, filter: 'blur(6px)', duration: 1.8, ease: 'power3.in' },
            0
          )
          // c) Dim, phir poora black (house page ka hero black se hi shuru hota hai)
          .fromTo(dim, { opacity: 0 }, { opacity: 0.7, duration: 0.9, ease: 'power2.in' }, 0.3)
          .to(dim, { opacity: 1, duration: 0.6, ease: 'power2.in' }, 1.2);
      });

      apiRef.current = { goTo: self.goTo };
    }, sectionRef);

    return () => {
      if (onMove) stage.removeEventListener('mousemove', onMove);
      unlockScroll();
      apiRef.current = null;
      ctx.revert();
    };
  }, [router]);

  const handleClick = (e, href) => {
    // Ctrl/Cmd/Shift click pe normal browser behaviour (new tab etc.)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    apiRef.current?.goTo(href);
  };

  return (
    <div ref={sectionRef} style={{ backgroundColor: '#f6f2eb', color: '#1c1a17' }} className="w-full">
      <section
        ref={stageRef}
        id="work"
        className="relative w-full overflow-hidden"
        style={{ height: '100svh' }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] opacity-60">Featured projects</p>
          <h2 className="text-4xl font-medium md:text-7xl">From stripped out to made good.</h2>
          <p className="mt-6 text-sm opacity-60">Scroll to walk through</p>
        </div>

        <div className="stage-dolly absolute inset-0 will-change-transform">
          {PROJECTS.map((p, i) => (
            <article
              key={p.slug}
              className="project-card pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
              style={{ zIndex: i + 1 }}
            >
              <div className="card-media absolute inset-0 will-change-transform">

                <div className="card-parallax absolute -inset-[4%]">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    sizes="100vw"
                    priority={i === 0}
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
              {/* Top shade: keeps the white header text readable on bright photos */}
<div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 via-black/25 to-transparent md:h-40" />

              <ProjectInfoCard project={p} onNavigate={handleClick} />
            </article>
          ))}
        </div>

        <p
          ref={counterRef}
          className="absolute bottom-8 right-6 z-50 text-sm tabular-nums text-white md:bottom-12 md:right-16"
        >
          01 / {String(PROJECTS.length).padStart(2, '0')}
        </p>

        {/* Transition dim: dolly ke upar, lekin counter ke neeche nahi, isliye z-[60] */}
        <div
          ref={dimRef}
          className="pointer-events-none absolute inset-0 z-[60] bg-black"
          style={{ opacity: 0 }}
        />
      </section>
    </div>
  );
}