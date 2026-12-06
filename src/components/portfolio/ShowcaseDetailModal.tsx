import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectDto } from '../../types/portfolio';

interface ShowcaseDetailModalProps {
  project: ProjectDto | null;
  onClose: () => void;
}

export const ShowcaseDetailModal: React.FC<ShowcaseDetailModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--wh-cream-12)] bg-[var(--wh-dark)] text-[var(--wh-cream)] shadow-2xl"
      >
        <div className="relative h-52 w-full overflow-hidden border-b border-[var(--wh-cream-12)] sm:h-60">
          <img
            src={project.artworkUrl}
            alt={project.artworkAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--wh-cream-30)] bg-[#111111]/85 text-[var(--wh-cream)] transition-colors hover:border-[var(--wh-accent)] hover:text-[var(--wh-accent)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="absolute right-6 bottom-4 left-6 flex items-center justify-between text-xs text-[var(--wh-cream-80)]">
            <span className="font-mono-tabular text-[var(--wh-accent)]">
              {project.indexNumber}
            </span>
            <span>{project.category}</span>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="font-display text-2xl font-bold tracking-tight text-[var(--wh-cream)]"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-[var(--wh-cream-80)] sm:text-base">
            {project.description}
          </p>

          <div className="mt-6 border-t border-[var(--wh-cream-12)] pt-5">
            <p className="text-xs font-medium text-[var(--wh-cream-50)]">
              Tools & Technologies
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[var(--wh-cream)]">
              {project.tags.map((tag, idx) => (
                <React.Fragment key={tag}>
                  <span>{tag}</span>
                  {idx < project.tags.length - 1 && (
                    <span className="text-[var(--wh-cream-30)]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-7 flex justify-end">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--wh-cream)] px-5 py-2.5 text-sm font-semibold text-[var(--wh-dark)] transition-colors hover:bg-[var(--wh-accent)] hover:text-[var(--wh-cream)]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
