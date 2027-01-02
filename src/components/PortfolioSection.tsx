import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SELECTED_PROJECTS, type ProjectItem } from '../data/catalogue';

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (project.screenshotUrl && !imageFailed) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[#E2D9C8] bg-[#FAF7F0]"
      >
        <img
          src={project.screenshotUrl}
          alt={`Live preview of ${project.name}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </a>
    );
  }

  const plateStyles: Record<
    ProjectItem['plateTheme'],
    {
      container: string;
      frame: string;
      indexText: string;
      monogram: string;
      title: string;
      note: string;
      rule: string;
    }
  > = {
    emerald: {
      container: 'bg-[#032A18] text-[#FAF7F0]',
      frame: 'border-[#C89B2E]/35',
      indexText: 'text-[#E2B64D]',
      monogram: 'text-[#F5E7C1]',
      title: 'text-[#FAF7F0]',
      note: 'text-[#C7D6CC]',
      rule: 'bg-[#C89B2E]/50',
    },
    charcoal: {
      container: 'bg-[#171E1A] text-[#FAF7F0]',
      frame: 'border-[#C89B2E]/30',
      indexText: 'text-[#E2B64D]',
      monogram: 'text-[#FAF7F0]',
      title: 'text-[#F5E7C1]',
      note: 'text-[#C2CCC5]',
      rule: 'bg-[#C89B2E]/45',
    },
    ivory: {
      container: 'bg-[#FAF7F0] text-[#032A18]',
      frame: 'border-[#D8CEBB]',
      indexText: 'text-[#845A06]',
      monogram: 'text-[#032A18]',
      title: 'text-[#032A18]',
      note: 'text-[#4A5B51]',
      rule: 'bg-[#C89B2E]/60',
    },
    parchment: {
      container: 'bg-[#F3EEE3] text-[#032A18]',
      frame: 'border-[#C89B2E]/40',
      indexText: 'text-[#845A06]',
      monogram: 'text-[#032A18]',
      title: 'text-[#032A18]',
      note: 'text-[#4A5B51]',
      rule: 'bg-[#C89B2E]/60',
    },
  };

  const styles = plateStyles[project.plateTheme];

  return (
    <div
      className={`relative flex min-h-[216px] w-full flex-col justify-between overflow-hidden border-b border-[#E2D9C8] p-3.5 sm:aspect-[16/10] sm:p-5 ${styles.container}`}
      aria-label={`${project.name} editorial project plate`}
    >
      <div
        className={`flex h-full flex-1 flex-col justify-between rounded-sm border p-3.5 transition-transform duration-500 ease-out group-hover:scale-[1.015] sm:p-5 ${styles.frame}`}
      >
        <div className="flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.1em] sm:text-[11px] sm:tracking-[0.12em]">
          <span className={`tabular-nums whitespace-nowrap ${styles.indexText}`}>
            Project {project.index}
          </span>
          <span className={`whitespace-nowrap ${styles.note}`}>{project.label}</span>
        </div>

        <div className="my-auto py-2 text-center">
          <p
            className={`font-serif text-3xl font-semibold tracking-[0.12em] sm:text-5xl ${styles.monogram}`}
          >
            {project.monogram}
          </p>
          <div
            className={`mx-auto my-2.5 h-px w-12 sm:my-3 sm:w-14 ${styles.rule}`}
            aria-hidden="true"
          />
          <p className={`font-serif text-base font-medium sm:text-lg ${styles.title}`}>
            {project.name}
          </p>
        </div>

        <p className={`text-center text-[10px] leading-snug sm:text-[11px] ${styles.note}`}>
          {project.plateNote ?? 'Digital Growth Studio'}
        </p>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  return (
    <section
      id="projects"
      aria-labelledby="selected-projects-heading"
      className="scroll-mt-24 rounded-sm border border-[#E2D9C8] bg-[#F3EEE3] px-6 py-12 lg:px-10 lg:py-14"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#845A06]">
            Our Portfolio
          </p>
          <h3
            id="selected-projects-heading"
            className="mt-2 font-serif text-3xl font-semibold text-[#032A18] lg:text-4xl"
          >
            Selected Projects
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[#38473F]">
            Explore a selection of digital experiences created to help businesses
            establish a stronger online presence.
          </p>
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-[#4A5B51] md:text-right">
          The first three projects are concept projects showcasing design and layout
          direction—not paid client work. The fourth is founder Nisha Kahar&apos;s
          personal portfolio.
        </p>
      </div>

      <div className="gold-divider-left mt-6 mb-9 max-w-md" aria-hidden="true" />

      <div className="grid gap-7 md:grid-cols-2">
        {SELECTED_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#D8CEBB] bg-[#FFFFFF] shadow-[0_1px_2px_rgba(3,42,24,0.03)] transition-all duration-300 hover:border-[#C89B2E] hover:shadow-[0_12px_28px_-16px_rgba(3,42,24,0.18)]"
          >
            <ProjectVisual project={project} />

            <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
                  <span className="font-medium text-[#845A06]">
                    {project.category}
                  </span>
                  <span
                    className={`whitespace-nowrap text-[11px] font-medium tracking-[0.06em] ${
                      project.isConcept ? 'text-[#4A5B51]' : 'text-[#032A18]'
                    }`}
                  >
                    {project.isConcept ? 'Concept Project' : "Founder's Portfolio"}
                  </span>
                </div>

                <h4 className="mt-2.5 font-serif text-2xl font-semibold leading-snug text-[#032A18]">
                  {project.name}
                </h4>

                <p className="mt-2.5 text-sm leading-relaxed text-[#38473F]">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EFE8DA] pt-4">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View Project: ${project.name}`}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-sm border border-[#032A18] bg-transparent px-5 py-2 text-sm font-medium text-[#032A18] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#032A18] hover:text-[#FAF7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
                >
                  View Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="text-[11px] font-medium tabular-nums tracking-[0.1em] text-[#845A06]/80">
                  {project.index}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
