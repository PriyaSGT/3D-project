import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PROJECTS, getProject, getNextProject } from '@/lib/projects';
import ProjectHero from '@/components/ProjectHero';
import ProjectStory from '@/components/project/ProjectStory';
import NextProject from '@/components/project/NextProject';
import Navbar from '@/components/navbar';

// Build one static page per project at build time.
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

// Browser tab title + description for each project.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.desc };
}

// Dynamic part: params is awaited here, inside <Suspense>.
async function ProjectContent({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const next = getNextProject(slug);

  return (
    // key={slug}: when you go from one project to the next, React would
    // normally reuse the same components. A new key forces a fresh mount,
    // so every animation (hero arrival, scroll reveals) plays again.
    <main key={slug} className="w-full bg-[#f6f2eb] text-[#1c1a17]">
      <Navbar />
      <ProjectHero src={p.room} alt={`Inside: ${p.title}`}>
        <Link
          href="/#work"
          className="hero-ui absolute left-6 top-6 z-10 rounded-full border border-white/60 px-5 py-2 text-xs uppercase tracking-[0.2em] backdrop-blur-md transition hover:bg-white hover:text-black md:left-16 md:top-10"
        >
          ← Back
        </Link>

        <div className="hero-ui absolute inset-x-6 bottom-20 max-w-4xl md:inset-x-16 md:bottom-16">
          <p className="text-xs uppercase tracking-[0.25em] opacity-80">
            {p.fig} · {p.meta}
          </p>
          <h1 className="mt-3 text-4xl font-medium leading-[1.05] md:text-7xl">{p.title}</h1>
        </div>

        {/* Small "scroll" hint, bottom right */}
        <p className="hero-ui absolute bottom-8 right-6 text-[10px] uppercase tracking-[0.3em] opacity-70 md:bottom-16 md:right-16">
          Scroll ↓
        </p>
      </ProjectHero>

      <ProjectStory project={p} />
      <NextProject project={next} />
    </main>
  );
}

// The default export stays sync and wraps the dynamic part in Suspense.
export default function ProjectPage({ params }) {
  return (
    <Suspense fallback={<div className="h-svh w-full bg-black" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
