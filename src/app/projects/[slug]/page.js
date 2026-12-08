import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PROJECTS } from '@/lib/projects';
import ProjectHero from '@/components/ProjectHero';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

// Dynamic hissa: yahan params await hota hai
async function ProjectContent({ params }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <main>
      <ProjectHero src={p.room} alt={`Inside: ${p.title}`}>
        <Link
          href="/#work"
          className="absolute left-6 top-6 rounded-full border border-white/60 px-5 py-2 text-xs uppercase tracking-[0.2em] backdrop-blur-md transition hover:bg-white hover:text-black md:left-16 md:top-10"
        >
          ← Back
        </Link>

        <div className="absolute bottom-50 left-6 w-[900px] md:bottom-16 md:left-16">
          <p className="text-xs uppercase tracking-widest opacity-80">
            {p.fig} · {p.meta}
          </p>
          <h1 className="mt-2 text-3xl font-medium md:text-6xl">{p.title}</h1>
          <p className="mt-3 text-sm opacity-90 md:text-base">{p.desc}</p>
        </div>
      </ProjectHero>

      {/* baaki project content yahan aayega */}
    </main>
  );
}

// Default export sync hai, aur Suspense se wrap karta hai
export default function ProjectPage({ params }) {
  return (
    <Suspense fallback={<div className="h-svh w-full bg-black" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}