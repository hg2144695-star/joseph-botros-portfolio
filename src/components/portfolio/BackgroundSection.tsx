import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { ExperienceDto } from '../../types/portfolio';

interface BackgroundSectionProps {
  experiences: ExperienceDto[];
  projectCount: number;
  certificateCount: number;
}

export const BackgroundSection: React.FC<BackgroundSectionProps> = ({
  experiences,
  projectCount,
  certificateCount,
}) => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        {/* Whdan Experience Title & Large Tabular Stats on #faf7f3 Cream */}
        <h2
          id="experience-heading"
          className="font-display text-4xl font-extrabold tracking-tight text-[var(--wh-dark)] sm:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          Experience
        </h2>

        <div className="mt-10 mb-14 flex flex-wrap gap-12 sm:gap-16">
          <div className="min-w-[110px]">
            <div
              className="font-display font-semibold tracking-tight text-[var(--wh-dark)] font-mono-tabular"
              style={{ fontSize: 'clamp(44px, 6vw, 76px)', lineHeight: 0.9 }}
            >
              {String(experiences.length).padStart(2, '0')}
            </div>
            <p className="mt-2 text-sm text-[var(--wh-dark-50)]">Roles</p>
          </div>

          <div className="min-w-[110px]">
            <div
              className="font-display font-semibold tracking-tight text-[var(--wh-dark)] font-mono-tabular"
              style={{ fontSize: 'clamp(44px, 6vw, 76px)', lineHeight: 0.9 }}
            >
              {String(projectCount).padStart(2, '0')}
            </div>
            <p className="mt-2 text-sm text-[var(--wh-dark-50)]">Projects</p>
          </div>

          <div className="min-w-[110px]">
            <div
              className="font-display font-semibold tracking-tight text-[var(--wh-accent)] font-mono-tabular"
              style={{ fontSize: 'clamp(44px, 6vw, 76px)', lineHeight: 0.9 }}
            >
              {String(certificateCount).padStart(2, '0')}
            </div>
            <p className="mt-2 text-sm text-[var(--wh-dark-50)]">Certificates</p>
          </div>
        </div>

        {/* Whdan Signature Left Coral Rail + Hover-Sweep Black Rows */}
        <div className="relative pl-5">
          <div
            className="absolute top-0 bottom-0 left-0 w-[2px] rounded-full bg-[var(--wh-accent)]"
            aria-hidden="true"
          />

          <div className="border-b border-[var(--wh-dark-12)]">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="wh-exp-row-wrap"
              >
                <div className="wh-exp-row-bg" aria-hidden="true" />
                <div className="wh-exp-row-inner grid grid-cols-1 items-center gap-4 px-4 py-7 md:grid-cols-[56px_170px_1fr_auto_44px] md:gap-6 md:px-5">
                  <div className="wh-exp-row-muted font-mono-tabular text-sm">
                    {exp.indexNumber}
                  </div>

                  <div className="font-mono-tabular text-sm font-medium">
                    {exp.period}
                  </div>

                  <div className="min-w-0">
                    <h3
                      className="font-display font-semibold tracking-tight"
                      style={{ fontSize: 'clamp(22px, 2.8vw, 38px)', lineHeight: 1.08 }}
                    >
                      {exp.organization}
                    </h3>
                    <p className="wh-exp-row-muted mt-1.5 text-base font-medium">
                      {exp.role}
                    </p>
                    <ul className="wh-exp-row-muted mt-2 space-y-1 text-sm">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-start md:justify-end">
                    <span className="wh-exp-row-muted text-xs font-medium whitespace-nowrap">
                      {exp.tag}
                    </span>
                  </div>

                  <div className="hidden h-10 w-10 items-center justify-center rounded-full wh-exp-row-arrow md:flex">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
