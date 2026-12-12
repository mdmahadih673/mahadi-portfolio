export default function ProjectDetailsLoading() {
  return (
    <div
      data-cursor-page="project-detail"
      className="min-h-screen bg-black px-6 pb-24 pt-32 text-[#FFFBD4] md:px-12 md:pt-40"
      aria-busy="true"
      aria-live="polite"
    >
      <article className="mx-auto max-w-6xl animate-pulse motion-reduce:animate-none">
        <p className="mb-10 font-mono-code text-xs uppercase tracking-widest text-[#A8A8A8]">
          Loading project details…
        </p>
        <div className="mb-10 space-y-4 border-b border-[#262626] pb-8">
          <div className="h-3 w-56 bg-[#191919]" />
          <div className="h-14 w-64 max-w-full bg-[#191919] md:h-20 md:w-96" />
          <div className="h-4 w-48 bg-[#191919]" />
        </div>
        <div className="aspect-[16/9] w-full border border-[#262626] bg-[#0D0D0D]" />
      </article>
    </div>
  );
}
