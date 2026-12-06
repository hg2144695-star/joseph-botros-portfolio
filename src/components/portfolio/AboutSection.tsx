import React from 'react';
import { motion } from 'motion/react';
import type { ProfileDto } from '../../types/portfolio';

interface AboutSectionProps {
  profile: ProfileDto;
  allSkills: string[];
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  profile,
  allSkills,
}) => {
  const doubledSkills = [...allSkills, ...allSkills];
  const statementWords = profile.statementHeadline.split(' ');

  return (
    <section aria-label="Engineering Statement and Skills">
      {/* Whdan-style Centered Statement on #faf7f3 Cream */}
      <div className="mx-auto max-w-[1240px] px-5 pt-10 pb-16 sm:px-10 sm:pt-14 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p
            className="font-display font-medium tracking-tight text-[var(--wh-dark)]"
            style={{
              fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)',
              lineHeight: 1.2,
              textWrap: 'balance',
            }}
          >
            {statementWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className={
                  idx < 3
                    ? 'text-[var(--wh-dark)]'
                    : 'text-[var(--wh-dark-50)] transition-colors duration-300 hover:text-[var(--wh-dark)]'
                }
              >
                {word}
                {idx < statementWords.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--wh-dark-50)] sm:text-base">
            {profile.statementSubcopy}
          </p>
        </motion.div>
      </div>

      {/* Cream Tech Stack Marquee Ribbon matching Whdan */}
      <div className="border-y border-[var(--wh-dark-12)] bg-[var(--wh-cream)] py-5">
        <div className="wh-marquee-viewport">
          <div className="wh-marquee-track items-center">
            {doubledSkills.map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="font-display text-lg font-semibold tracking-tight text-[var(--wh-dark)] whitespace-nowrap sm:text-2xl"
              >
                {skill}
                <span className="ml-6 text-[var(--wh-accent)]" aria-hidden="true">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
