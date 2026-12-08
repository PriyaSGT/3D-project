'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// ---- Tuning knobs ----------------------------------------------------------
const START = 'top 85%'; // reveal when the top of an element hits 85% down the screen
const PARALLAX = 7; // how far images drift inside their frame (in %)
// ---------------------------------------------------------------------------

// Shared page width, used by every block so the edges line up.
const WRAP = 'mx-auto w-full max-w-[1400px] px-6 md:px-16';

export default function ProjectStory({ project }) {
  const rootRef = useRef(null);

  // useGSAP = useEffect made for GSAP. Every tween and ScrollTrigger created
  // inside is cleaned up automatically when the page unmounts.
  // `scope: rootRef` means selectors like '[data-reveal]' only search
  // inside this component, not the whole page.
  useGSAP(
    () => {
      // gsap.matchMedia: run the animations only if the user has NOT asked
      // their system for reduced motion. Otherwise everything is just visible.
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1) LINES: headings and big quotes slide up line by line,
        //    each line behind a mask (like text rising out of a slot).
        gsap.utils.toArray('[data-reveal="lines"]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines', // wraps every line in an overflow:hidden box
            autoSplit: true, // re-splits on resize / font load
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                ease: 'power4.out',
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: START, once: true },
              }),
          });
        });

        // 2) FADE: paragraphs and small text fade up softly.
        //    Children of a [data-reveal="stagger"] group come in one after another.
        gsap.utils.toArray('[data-reveal="fade"]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: START, once: true },
          });
        });

        gsap.utils.toArray('[data-reveal="stagger"]').forEach((group) => {
          gsap.from(group.children, {
            y: 24,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: group, start: START, once: true },
          });
        });

        // 3) IMAGES: the frame "wipes" open from the bottom (clip-path),
        //    while the photo inside zooms out from 1.25 to 1.
        gsap.utils.toArray('[data-reveal="image"]').forEach((frame) => {
          const photo = frame.querySelector('[data-photo]');

          gsap
            .timeline({ scrollTrigger: { trigger: frame, start: START, once: true } })
            .fromTo(
              frame,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut' }
            )
            .from(photo, { scale: 1.25, duration: 1.8, ease: 'power3.out' }, 0);

          // 4) PARALLAX: while the frame scrolls through the screen, the photo
          //    moves a little slower than the page. `scrub: true` ties the
          //    movement directly to the scrollbar (no time, only scroll).
          gsap.fromTo(
            photo,
            { yPercent: -PARALLAX },
            {
              yPercent: PARALLAX,
              ease: 'none',
              scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          );
        });
      });
    },
    { scope: rootRef }
  );

  const specs = [
    ['Location', project.location],
    ['Scope', project.scope],
    ['Duration', project.duration],
    ['Completed', project.completed],
  ];

  return (
    <div ref={rootRef} className="overflow-hidden pb-24 md:pb-40">
      {/* ---------- Intro: project facts + summary ---------- */}
      <section className={`${WRAP} grid gap-12 py-20 md:grid-cols-12 md:gap-8 md:py-32`}>
        <dl data-reveal="stagger" className="md:col-span-4">
          {specs.map(([label, value]) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-6 border-t border-[#1c1a17]/15 py-4 text-sm"
            >
              <dt className="uppercase tracking-[0.2em] opacity-50">{label}</dt>
              <dd className="text-right">{value}</dd>
            </div>
          ))}
        </dl>

        <p
          data-reveal="lines"
          className="text-2xl leading-snug md:col-span-7 md:col-start-6 md:text-4xl"
        >
          {project.desc}
        </p>
      </section>

      {/* ---------- Story: text and images, in the order of the data ---------- */}
      <div className="flex flex-col gap-24 md:gap-40">
        {project.story.map((block, i) => (
          <StoryBlock key={i} block={block} />
        ))}
      </div>
    </div>
  );
}

// Picks the right layout for one block of the story.
function StoryBlock({ block }) {
  switch (block.type) {
    case 'text':
      return (
        <section className={`${WRAP} grid gap-6 md:grid-cols-12 md:gap-8`}>
          <h2 data-reveal="lines" className="text-3xl font-medium md:col-span-4 md:text-5xl">
            {block.heading}
          </h2>
          <p
            data-reveal="fade"
            className="max-w-xl text-base leading-relaxed opacity-75 md:col-span-6 md:col-start-7 md:text-lg"
          >
            {block.body}
          </p>
        </section>
      );

    case 'image':
      // 'full' = edge to edge, 'inset' = narrower, pushed to the right.
      return block.size === 'full' ? (
        <Frame src={block.src} alt={block.alt} sizes="100vw" className="aspect-[4/5] w-full md:aspect-[16/9]" />
      ) : (
        <div className={WRAP}>
          <Frame
            src={block.src}
            alt={block.alt}
            sizes="(min-width: 768px) 60vw, 100vw"
            className="aspect-[4/5] w-full md:ml-auto md:w-7/12"
          />
        </div>
      );

    case 'pair':
      return (
        <div className={`${WRAP} grid gap-6 md:grid-cols-2 md:gap-8`}>
          {block.images.map((img, i) => (
            <Frame
              key={img.alt}
              src={img.src}
              alt={img.alt}
              sizes="(min-width: 768px) 50vw, 100vw"
              // second image sits lower on desktop for an editorial, staggered look
              className={`aspect-[4/5] w-full ${i === 1 ? 'md:mt-32' : ''}`}
            />
          ))}
        </div>
      );

    case 'quote':
      return (
        <section className={WRAP}>
          <blockquote
            data-reveal="lines"
            className="mx-auto max-w-4xl text-center text-3xl font-medium leading-tight md:text-6xl"
          >
            {block.text}
          </blockquote>
        </section>
      );

    default:
      return null;
  }
}

// One image "frame". The outer <figure> is the window (it clips),
// the inner div is a bit taller than the window, so it has room to move
// up and down for the parallax without showing empty edges.
function Frame({ src, alt, sizes, className = '' }) {
  return (
    <figure data-reveal="image" className={`relative overflow-hidden bg-[#e9e3d9] ${className}`}>
      <div data-photo className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </figure>
  );
}
