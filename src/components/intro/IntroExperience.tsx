import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'lucide-react';
import type { ProfileDto, WaveDescriptorNode } from '../../types/portfolio';
import { HeroParticlesCanvas } from '../portfolio/HeroParticlesCanvas';
import { WavyUnlockSlider } from './WavyUnlockSlider';

interface IntroExperienceProps {
  profile: ProfileDto;
  descriptors: WaveDescriptorNode[];
  onUnlock: () => void;
}

export const IntroExperience: React.FC<IntroExperienceProps> = ({
  profile,
  descriptors,
  onUnlock,
}) => {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <motion.section
      key="intro-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: -18,
        transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
      }}
      className="intro-screen px-5 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10"
      aria-label="Joseph Botros Introduction"
    >
      {/* Same animated dots, coral-halo particles & paper grain as Hero page 1 */}
      <HeroParticlesCanvas />
      <div className="wh-paper-grain" aria-hidden="true" />

      <header className="relative z-10 mx-auto flex w-full max-w-[1240px] items-center justify-between border-b border-[var(--wh-dark-12)] pb-5">
        <span className="font-display text-lg font-bold tracking-tight text-[var(--wh-dark)] whitespace-nowrap">
          {profile.fullName}
        </span>
        <div className="flex items-center gap-3 text-xs font-medium tracking-wide text-[var(--wh-dark-50)] sm:text-sm">
          <span>{profile.primaryTitle}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular text-[var(--wh-dark)]">©{profile.yearLabel}</span>
        </div>
      </header>

      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1240px] grid-cols-1 items-stretch gap-8 py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
        {/* Left: Real Name, Specialization & Bio */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <p className="mb-3 text-sm font-semibold tracking-wide text-[var(--wh-accent)]">
            {profile.primaryTitle} · {profile.secondaryTitle}
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-[var(--wh-dark)]"
            style={{
              fontSize: 'clamp(3rem, 6.4vw, 5.5rem)',
              lineHeight: 0.96,
              textWrap: 'balance',
            }}
          >
            {profile.fullName}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--wh-dark-80)] sm:text-lg">
            {profile.introBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--wh-dark-12)] pt-5 text-sm text-[var(--wh-dark-50)]">
            <span>{profile.university}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.location}</span>
          </div>
        </motion.div>

        {/* Right: Joseph's Actual Photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="intro-portrait-frame aspect-[4/5] w-full max-h-[470px] lg:h-full">
            {!portraitFailed ? (
              <img
                src={profile.portraitUrl}
                alt={profile.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#17171b] p-6 text-center">
                <User className="h-8 w-8 text-[var(--wh-accent)]" aria-hidden="true" />
                <p className="font-display text-xl font-bold text-[var(--wh-cream)]">
                  {profile.fullName}
                </p>
                <p className="text-sm text-[var(--wh-cream-50)]">{profile.primaryTitle}</p>
              </div>
            )}
            <div className="intro-portrait-scrim" aria-hidden="true" />
            <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between text-xs text-[var(--wh-cream)]">
              <span className="font-medium">{profile.fullName}</span>
              <span className="font-mono-tabular text-[var(--wh-cream-80)]">
                {profile.primaryTitle}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-[1240px] pb-2"
      >
        <WavyUnlockSlider descriptors={descriptors} onUnlock={onUnlock} />
      </motion.div>
    </motion.section>
  );
};
