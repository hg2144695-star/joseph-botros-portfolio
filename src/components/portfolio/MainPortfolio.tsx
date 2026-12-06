import React from 'react';
import { motion } from 'motion/react';
import type { PortfolioViewModel } from '../../types/portfolio';
import { Navbar } from './Navbar';
import { HeroBioStage } from './HeroBioStage';
import { AboutSection } from './AboutSection';
import { ServicesShowcaseSection } from './ServicesShowcaseSection';
import { BackgroundSection } from './BackgroundSection';
import { CertificatesSection } from './CertificatesSection';
import { ContactFooterSection } from './ContactFooterSection';

interface MainPortfolioProps {
  data: PortfolioViewModel;
  onReplayIntro: () => void;
}

export const MainPortfolio: React.FC<MainPortfolioProps> = ({
  data,
  onReplayIntro,
}) => {
  return (
    <motion.div
      key="main-portfolio"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="portfolio-root"
    >
      <Navbar brandName="Joseph" onReplayIntro={onReplayIntro} />
      <main>
        <HeroBioStage profile={data.profile} />
        <AboutSection
          profile={data.profile}
          allSkills={data.allSkillsMarquee}
        />
        <ServicesShowcaseSection
          projects={data.projects}
          skillGroups={data.skillGroups}
        />
        <BackgroundSection
          experiences={data.experiences}
          projectCount={data.projects.length}
          certificateCount={data.certificates.length}
        />
        <CertificatesSection certificates={data.certificates} />
      </main>
      <ContactFooterSection
        profile={data.profile}
        onReplayIntro={onReplayIntro}
      />
    </motion.div>
  );
};
