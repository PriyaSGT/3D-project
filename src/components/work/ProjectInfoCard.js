import Link from 'next/link';
import { Newsreader } from 'next/font/google';
 
// Serif font for the title
const serif = Newsreader({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });
 
const LINE_W = 84; // width of the diagonal line box (px)
const LINE_H = 56; // height of the diagonal line box (px)
 
export default function ProjectInfoCard({ project, onNavigate }) {
  const href = `/projects/${project.slug}`;
  const { x = 24, y = 44 } = project.pin ?? {}; // dot position in % of the screen
  const flip = x > 50; // dot on the right half? put the panel on its left
 
  return (
    <div
      className="card-info pointer-events-none absolute inset-x-4 bottom-20 z-10 md:inset-x-auto md:bottom-auto md:left-(--pin-x) md:top-(--pin-y)"
      style={{ '--pin-x': `${x}%`, '--pin-y': `${y}%` }}
    >
      {/* Dot (desktop only) */}
      <span className="info-dot absolute left-0 top-0 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/90 bg-white/20 md:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
      </span>
 
      {/* Line from the dot to the panel corner (desktop only).
          pathLength="1" lets GSAP "draw" it: strokeDashoffset 1 -> 0 */}
      <svg
        width={LINE_W}
        height={LINE_H}
        className="absolute hidden overflow-visible md:block"
        style={{ top: -LINE_H, left: flip ? -LINE_W : 0 }}
      >
        <line
          className="info-line"
          x1={flip ? LINE_W : 0} y1={LINE_H}
          x2={flip ? 0 : LINE_W} y2={0}
          pathLength="1" strokeDasharray="1" strokeDashoffset="1"
          stroke="white" strokeOpacity="0.85" strokeWidth="1"
        />
      </svg>
 
      {/* Glass panel */}
      <div
        className={`info-panel border border-white/15 bg-neutral-800/55 p-5 text-white backdrop-blur-md md:absolute md:top-[calc(var(--line-h)*-1)] md:w-[min(22rem,38vw)] md:p-7 opacity-0.6 ${
          flip ? 'md:right-(--line-w)' : 'md:left-(--line-w)'
        }`}
        style={{ '--line-w': `${LINE_W}px`, '--line-h': `${LINE_H}px` }}
      >
        <p className="info-reveal text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
          {project.fig} · {project.location}
        </p>
        <h3 className={`${serif.className} info-reveal mt-2 text-2xl font-light leading-tight md:text-[2rem]`}>
          {project.title}
        </h3>
        <p className="info-reveal mt-2 text-sm text-white/70">{project.meta}</p>
        <Link
          href={href}
          tabIndex={-1}
          aria-label={`View project: ${project.title}`}
          onClick={(e) => onNavigate(e, href)}
          className="card-cta-btn info-reveal pointer-events-none mt-6 inline-block text-sm text-white underline decoration-white/50 underline-offset-[6px] hover:decoration-white"
        >
          View project →
        </Link>
      </div>
    </div>
  );
}
 