import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, FileText, User } from 'lucide-react';
import type { ProfileDto } from '../../types/portfolio';
import { HeroParticlesCanvas } from './HeroParticlesCanvas';
import { HoloBoltPrism, HoloStarPrism } from './HoloShapes';

interface HeroBioStageProps {
  profile: ProfileDto;
}

export const HeroBioStage: React.FC<HeroBioStageProps> = ({ profile }) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Scroll-linked 3D portrait choreography matching Whdan:
  // Starts smaller & grayscale at bottom center of Hero -> scales up, moves to center & flips 180deg to full color in Bio
  const avatarY = useTransform(scrollYProgress, [0, 0.82, 1], ['23vh', '2vh', '2vh']);
  const avatarScale = useTransform(scrollYProgress, [0, 0.82, 1], [0.58, 1, 1]);
  const avatarRotateY = useTransform(scrollYProgress, [0.06, 0.82, 1], [0, 180, 180]);

  const scrollToProjects = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={stageRef} className="relative bg-[var(--wh-cream)]">
      <div className="wh-paper-grain" aria-hidden="true" />

      {/* Desktop Sticky 3D Flipping Avatar spanning Hero -> Bio */}
      <div
        className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
        aria-hidden="true"
      >
        <div
          className="sticky top-0 flex h-[100dvh] w-full items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            style={{
              y: avatarY,
              scale: avatarScale,
              rotateY: avatarRotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative aspect-[0.877] w-[365px]"
          >
            {/* Front Face (Hero): Grayscale */}
            <div
              style={{ backfaceVisibility: 'hidden' }}
              className="absolute inset-0 overflow-hidden rounded-[20px] border border-[var(--wh-dark-12)] bg-[#d9d6d0] shadow-[0_20px_48px_rgba(17,17,17,0.14)]"
            >
              {!imgError ? (
                <img
                  src={profile.portraitUrl}
                  alt={profile.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                  style={{ filter: 'grayscale(100%) contrast(1.06)' }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[var(--wh-dark)] text-[var(--wh-cream)]">
                  <User className="h-10 w-10 text-[var(--wh-accent)]" />
                </div>
              )}
            </div>

            {/* Back Face (Bio): Full Color (flipped 180deg so upright when revealed) */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-0 overflow-hidden rounded-[20px] border border-[var(--wh-dark-12)] bg-[#e5e0d8] shadow-[0_24px_56px_rgba(17,17,17,0.16)]"
            >
              {!imgError ? (
                <img
                  src={profile.portraitUrl}
                  alt={profile.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[var(--wh-dark)] text-[var(--wh-cream)]">
                  <User className="h-10 w-10 text-[var(--wh-accent)]" />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* PAGE 1: HERO SECTION */}
      <section
        id="hero-section"
        className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-5 pt-28 pb-6 sm:px-10 sm:pt-32 sm:pb-8"
      >
        <HeroParticlesCanvas />

        <div className="relative z-10 h-4 sm:h-8" aria-hidden="true" />

        {/* Giant AI ENGINEER Title + Glossy 3D Star & Bolt */}
        <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1340px] items-center justify-center py-6">
          <div className="relative inline-block max-w-full">
            <div className="pointer-events-auto absolute -top-7 -left-3 z-20 h-14 w-14 sm:-top-11 sm:-left-6 sm:h-24 sm:w-24 lg:-top-14 lg:-left-8 lg:h-28 lg:w-28">
              <HoloStarPrism className="h-full w-full" />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-center font-extrabold tracking-[-0.04em] text-[var(--wh-dark)] uppercase select-none"
              style={{
                fontSize: 'clamp(2.85rem, 11.4vw, 10.25rem)',
                lineHeight: 0.92,
              }}
            >
              {profile.primaryTitle}
            </motion.h1>

            <div className="pointer-events-auto absolute -right-2 -bottom-7 z-20 h-12 w-12 sm:-right-4 sm:-bottom-10 sm:h-20 sm:w-20 lg:-right-6 lg:-bottom-12 lg:h-24 lg:w-24">
              <HoloBoltPrism className="h-full w-full" />
            </div>
          </div>
        </div>

        {/* Bottom Row: ©2026 | Portrait spacer/mobile portrait | CS & AI · LOTUS UNIVERSITY */}
        <div className="relative z-10 mx-auto mt-4 grid w-full max-w-[1380px] grid-cols-1 items-end gap-6 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 flex justify-center sm:order-1 sm:justify-start"
          >
            <span
              className="font-body font-medium tracking-[-0.03em] text-[var(--wh-dark)] font-mono-tabular"
              style={{ fontSize: 'clamp(2rem, 4.1vw, 3.5rem)', lineHeight: 1 }}
            >
              ©{profile.yearLabel}
            </span>
          </motion.div>

          {/* Spacer on desktop (sticky 3D avatar occupies this spot) + static fallback on tablet/mobile */}
          <div className="order-1 flex justify-center sm:order-2">
            <div className="hidden h-[240px] w-[212px] lg:block" aria-hidden="true" />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="wh-avatar-card relative aspect-[0.877] w-[185px] sm:w-[205px] lg:hidden"
            >
              {!imgError ? (
                <img
                  src={profile.portraitUrl}
                  alt={profile.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="wh-avatar-img h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[var(--wh-dark)] text-[var(--wh-cream)]">
                  <User className="h-8 w-8 text-[var(--wh-accent)]" />
                </div>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="order-3 flex justify-center sm:justify-end"
          >
            <p className="font-body text-xs font-medium tracking-[0.04em] text-[var(--wh-dark)] uppercase sm:text-sm">
              CS &amp; AI · LOTUS UNIVERSITY
            </p>
          </motion.div>
        </div>
      </section>

      {/* PAGE 2: HEY! BIO SECTION (Matching Whdan Screenshot 2) */}
      <section
        id="bio-section"
        className="relative z-10 flex min-h-[100dvh] items-center px-5 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto grid w-full max-w-[1260px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Hey! at top, Bold Lead Intro at bottom */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-12 lg:col-span-4 lg:min-h-[430px]"
          >
            <h2
              className="font-display font-bold tracking-tight text-[var(--wh-dark)]"
              style={{
                fontSize: 'clamp(3rem, 5vw, 4.5rem)',
                lineHeight: 0.96,
              }}
            >
              Hey!
            </h2>

            <p
              className="font-display text-lg font-semibold leading-snug tracking-tight text-[var(--wh-dark)] sm:text-[21px]"
              style={{ textWrap: 'balance' }}
            >
              {profile.bioHeadline}
            </p>
          </motion.div>

          {/* Center Column: Desktop spacer for sticky 3D flipped portrait + Mobile/Tablet animated flip */}
          <div className="flex justify-center lg:col-span-4">
            <div className="hidden h-[430px] w-[365px] lg:block" aria-hidden="true" />
            <motion.div
              initial={{ opacity: 0, rotateY: -90, scale: 0.92 }}
              whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={{ perspective: '1000px' }}
              className="relative aspect-[0.877] w-[280px] overflow-hidden rounded-[20px] border border-[var(--wh-dark-12)] bg-[#e5e0d8] shadow-[0_20px_48px_rgba(17,17,17,0.14)] sm:w-[330px] lg:hidden"
            >
              {!imgError ? (
                <img
                  src={profile.portraitUrl}
                  alt={profile.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[var(--wh-dark)] text-[var(--wh-cream)]">
                  <User className="h-10 w-10 text-[var(--wh-accent)]" />
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Column: Paragraphs + View Projects [↗] matching Whdan Screenshot 2 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-4 lg:pt-8"
          >
            <div className="space-y-6 text-sm leading-relaxed text-[var(--wh-dark-80)] sm:text-[15.5px]">
              <p>{profile.bioParagraphOne}</p>
              <p>{profile.bioParagraphTwo}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-3 text-sm font-semibold text-[var(--wh-dark)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--wh-accent)]"
              >
                <span>View Projects</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--wh-dark-12)] bg-[var(--wh-cream)] text-[var(--wh-dark)] transition-colors duration-150 group-hover:border-[var(--wh-dark)] group-hover:bg-[var(--wh-dark)] group-hover:text-[var(--wh-cream)]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--wh-dark-50)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--wh-dark)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
