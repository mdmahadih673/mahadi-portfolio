import Image from 'next/image';
import Link from 'next/link';
import { projectsData } from '@/data/projects';
import { ExternalLink, ArrowUpRight, FolderGit2, Check } from 'lucide-react';
import { GithubIcon } from './Icons';

const featuredProjectIds = ['redlink', 'frostfit', 'mentorlagbe'];

export default function ProjectsSection({ showAll = false }) {
  const visibleProjects = showAll
    ? [...projectsData].reverse()
    : featuredProjectIds
        .map((id) => projectsData.find((project) => project.id === id))
        .filter(Boolean);

  if (showAll) {
    return (
      <section
        id="works"
        className="min-h-screen border-t border-[#1F1F1F] bg-black px-5 py-24 text-[#FFFBD4] selection:bg-[#A90E02] selection:text-[#FFFBD4] sm:px-8 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-[1440px]">
          <div data-enter="mask" className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#262626] pb-7 md:mb-12">
            <div>
              <p className="mb-3 flex items-center gap-3 font-mono-code text-xs font-bold uppercase tracking-widest text-[#A90E02]">
                <span className="h-[2px] w-8 bg-[#A90E02]" /> {String(visibleProjects.length).padStart(2, '0')} / PROJECTS
              </p>
              <h1 className="font-display text-5xl uppercase leading-none tracking-tight text-[#FFFBD4] sm:text-6xl md:text-7xl">
                All projects
              </h1>
              <p className="mt-3 max-w-xl font-editorial text-sm leading-relaxed text-[#A8A8A8] md:text-base">
                A selection of web applications, from appointment booking to commerce and travel.
              </p>
            </div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[#A8A8A8]">
              {String(visibleProjects.length).padStart(2, '0')} projects
            </span>
          </div>

          <div data-stagger="0.07" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visibleProjects.map((project, index) => (
              <article key={project.id} className="project-card skill-card group flex min-w-0 flex-col border border-[#262626] bg-[#080808] transition-colors duration-300 hover:border-[#55504A] motion-reduce:transition-none">
                <a href={`/projects/${project.id}`} aria-label={`View ${project.title} project details`} className="project-img-wrap relative z-0 isolate block aspect-[16/10] overflow-hidden border-b border-[#262626] bg-[#101010] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#FFFBD4]">
                  <Image
                    src={project.image}
                    alt={`${project.title} project cover`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1279px) 50vw, 25vw"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
                  />
                  <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate border border-white/20 bg-black/75 px-2 py-1 font-mono-code text-[10px] uppercase tracking-wider text-[#FFFBD4]">
                    {project.category}
                  </span>
                </a>

                <div className="relative z-10 flex flex-1 flex-col bg-[#080808] p-4">
                  <p className="mb-2 font-mono-code text-[10px] uppercase tracking-widest text-[#A8A8A8]">
                    {project.number} <span className="px-1 text-[#A90E02]">/</span> {project.year}
                  </p>
                  <h2 className="font-display text-2xl uppercase leading-none tracking-wide text-[#FFFBD4]">
                    {project.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 min-h-10 font-editorial text-sm leading-5 text-[#A8A8A8]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex min-h-6 flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((technology) => (
                      <span key={technology} className="tech-chip px-2 py-1 font-mono-code text-[9px] uppercase tracking-wide text-[#C8C8C8]">
                        {technology}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-1 py-1 font-mono-code text-[9px] text-[#A8A8A8]">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#262626] pt-4 mt-5">
                    <a href={`/projects/${project.id}`} className="snake-hover snake-hover-fast inline-flex items-center gap-2 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#FFFBD4] transition-colors hover:text-[#C61108] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFBD4]">
                      Details <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live site`} className="snake-hover snake-hover-reverse inline-flex items-center gap-1.5 font-mono-code text-[10px] uppercase tracking-wider text-[#A8A8A8] transition-colors hover:text-[#FFFBD4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFBD4]">
                      Live <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="works"
      className="relative w-full bg-black text-[#FFFBD4] py-24 md:py-36 px-6 md:px-12 selection:bg-[#A90E02] selection:text-[#FFFBD4] border-t border-[#1F1F1F]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Index Header */}
        <div data-enter="left" className="flex items-center justify-between border-b border-[#262626] pb-6 mb-16">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#A90E02]" />
            <span className="font-mono-code text-xs font-bold tracking-widest text-[#A90E02] uppercase">
              [ 04 / WORKS ]
            </span>
          </div>
          <span className="font-mono-code text-xs text-[#A8A8A8] uppercase tracking-widest">
            FEATURED PRODUCTIONS
          </span>
        </div>

        {/* Section Heading */}
        <div data-enter="mask" className="mb-20 md:mb-28">
          <p className="font-mono-code text-xs tracking-widest text-[#A8A8A8] uppercase mb-4">
            {'// CURATED DEVELOPMENT SHOWCASE'}
          </p>
          <h2 className="font-display text-6xl sm:text-8xl md:text-9xl text-[#FFFBD4] uppercase tracking-tight leading-[0.88]">
            SELECTED
            <br />
            <span className="text-[#A90E02]">WORKS.</span>
          </h2>
          <p className="mt-4 font-editorial text-sm md:text-base text-[#A8A8A8] max-w-xl">
            Real full-stack web applications and AI-driven platforms developed with modern
            paradigms, modular architectures, and clean codebases.
          </p>
        </div>

        {/* Project Entries List with Varied Layouts */}
        <div data-stagger="0.18" className="space-y-28 md:space-y-40">
          {visibleProjects.map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={project.id}
                className="project-item relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Visual Preview Column (7 cols) */}
                <div
                  className={`project-img-wrap relative aspect-[16/10] w-full overflow-hidden bg-[#0F0F0F] border-2 border-[#222222] group ${
                    isEven ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-7 lg:order-1'
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} - Screenshot Preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle top bar overlay on preview */}
                  <div className="absolute top-0 left-0 right-0 p-3 bg-black/80 border-b border-[#222222] flex items-center justify-between font-mono-code text-[11px] text-[#A8A8A8]">
                    <span>{'// '}{project.category}</span>
                    <span className="text-[#A90E02] font-bold">{project.year}</span>
                  </div>

                  {/* Corner Accent Box */}
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#A90E02]" />
                </div>

                {/* Content & Details Column (5 cols) */}
                <div
                  className={`project-content flex flex-col justify-center ${
                    isEven ? 'lg:col-span-5 lg:order-1' : 'lg:col-span-5 lg:order-2'
                  }`}
                >
                  {/* Number & Category */}
                  <div className="flex items-center gap-3 mb-4 font-mono-code text-xs text-[#A8A8A8]">
                    <span className="text-[#A90E02] font-bold text-lg">
                      {project.number}
                    </span>
                    <span>/</span>
                    <span className="uppercase tracking-widest">
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#FFFBD4] uppercase tracking-wide leading-none mb-3">
                    {project.title}
                  </h3>

                  {/* Tagline */}
                  <p className="font-mono-code text-xs text-[#A90E02] uppercase tracking-wider mb-5">
                    {project.tagline}
                  </p>

                  {/* Overview */}
                  <p className="font-editorial text-sm md:text-base text-[#A8A8A8] leading-relaxed mb-6">
                    {project.overview}
                  </p>

                  {/* Key Features List */}
                  <div className="space-y-2 mb-8 border-l border-[#262626] pl-4">
                    {project.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5">
                        <Check className="w-3.5 h-3.5 text-[#A90E02] shrink-0 mt-1" />
                        <span className="font-editorial text-xs text-[#FFFBD4]/90">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="tech-chip px-2.5 py-1 font-mono-code text-[11px] text-[#FFFBD4] tracking-wider uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`/projects/${project.id}`}
                      className="snake-hover snake-hover-fast inline-flex items-center gap-2 border border-[#FFFBD4]/40 px-4 py-3 font-mono-code text-xs uppercase tracking-wider text-[#FFFBD4] transition-colors hover:border-[#FFFBD4] hover:bg-[#FFFBD4] hover:text-black"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="snake-hover snake-hover-reverse inline-flex items-center gap-2 px-5 py-3 bg-[#A90E02] text-[#FFFBD4] font-mono-code text-xs uppercase tracking-wider font-bold hover:bg-[#850b02] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Preview</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="snake-hover snake-hover-fast inline-flex items-center gap-2 px-4 py-3 border border-[#333333] text-[#FFFBD4] font-mono-code text-xs uppercase tracking-wider hover:border-[#A90E02] hover:text-[#A90E02] transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>{project.backendGithub ? 'Frontend Code' : 'GitHub Code'}</span>
                    </a>
                    {project.backendGithub && (
                      <a
                        href={project.backendGithub}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="snake-hover snake-hover-reverse inline-flex items-center gap-2 px-4 py-3 border border-[#333333] text-[#FFFBD4] font-mono-code text-xs uppercase tracking-wider hover:border-[#A90E02] hover:text-[#A90E02] transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>Backend Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {!showAll && (
          <div className="mt-16 flex justify-center md:mt-20">
            {/* Force a fresh document load to avoid stale client-side route data. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/projects"
              className="snake-hover snake-hover-fast inline-flex items-center gap-3 border border-[#FFFBD4]/40 px-6 py-4 font-mono-code text-xs font-bold uppercase tracking-widest text-[#FFFBD4] transition-colors hover:border-[#A90E02] hover:bg-[#A90E02]"
            >
              See All Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
