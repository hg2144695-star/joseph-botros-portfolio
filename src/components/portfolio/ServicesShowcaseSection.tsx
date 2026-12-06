import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectDto, SkillGroupDto } from '../../types/portfolio';
import { ShowcaseDetailModal } from './ShowcaseDetailModal';

interface ServicesShowcaseSectionProps {
  projects: ProjectDto[];
  skillGroups: SkillGroupDto[];
}

export const ServicesShowcaseSection: React.FC<ServicesShowcaseSectionProps> = ({
  projects,
  skillGroups,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectDto | null>(null);

  return (
    <section
      id="services"
      className="py-16 sm:py-24"
      aria-labelledby="projects-skills-heading"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        {/* Header matching Whdan Services & Projects */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2
              id="projects-skills-heading"
              className="font-display text-4xl font-extrabold tracking-tight text-[var(--wh-dark)] sm:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              Projects &amp; Skills
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--wh-dark-50)] sm:text-base">
            Real data analysis projects with full code on GitHub, paired with core programming and machine learning skills. Click any card to inspect details.
          </p>
        </div>

        {/* Whdan-style Dark #15151a Visual Showcase Cards + Clean Summaries */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              {/* Whdan-style 16px rounded dark media card */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="wh-reel-card group relative aspect-[16/10] w-full text-left"
              >
                <img
                  src={project.artworkUrl}
                  alt={project.artworkAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(8,8,12,0.88) 0%, rgba(8,8,12,0.28) 46%, rgba(8,8,12,0) 70%)',
                  }}
                  aria-hidden="true"
                />
                <div className="absolute top-3.5 right-4 left-4 flex items-center justify-between text-xs text-[var(--wh-cream-80)]">
                  <span className="font-mono-tabular font-semibold text-[var(--wh-accent)]">
                    {project.indexNumber}
                  </span>
                  <span>{project.category}</span>
                </div>
                <h3 className="absolute right-4 bottom-3.5 left-4 font-display text-lg font-semibold leading-snug text-[#faf7f3]">
                  {project.title}
                </h3>
              </button>

              <p className="mt-4 text-sm leading-relaxed text-[var(--wh-dark-80)]">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--wh-dark-12)] pt-3.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--wh-dark-50)]">
                  {project.tags.slice(0, 3).map((tag, tIdx) => (
                    <React.Fragment key={tag}>
                      <span>{tag}</span>
                      {tIdx < Math.min(2, project.tags.length - 1) && (
                        <span aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--wh-dark)] whitespace-nowrap shrink-0 hover:text-[var(--wh-accent)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Whdan-style Bordered Cream Skill Cards (.framer-1u44cz3) */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <motion.article
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="wh-cream-card flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--wh-dark-12)] pb-4">
                  <h3 className="font-display text-lg font-bold tracking-tight text-[var(--wh-dark)]">
                    {group.title}
                  </h3>
                  <span className="font-mono-tabular text-xs font-semibold text-[var(--wh-accent)]">
                    {group.indexNumber}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-[var(--wh-dark-80)]">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ShowcaseDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
