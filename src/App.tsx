import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { IntroExperience } from './components/intro/IntroExperience';
import { MainPortfolio } from './components/portfolio/MainPortfolio';
import { portfolioData } from './data/portfolioData';
import { getPortfolioViewModel } from './services/portfolioService';
import type { PortfolioViewModel } from './types/portfolio';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [viewModel, setViewModel] = useState<PortfolioViewModel>(portfolioData);

  useEffect(() => {
    let isMounted = true;
    getPortfolioViewModel().then((data) => {
      if (isMounted) {
        setViewModel(data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleUnlock = () => {
    setIsUnlocked(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReplayIntro = () => {
    setIsUnlocked(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <IntroExperience
            key="intro"
            profile={viewModel.profile}
            descriptors={viewModel.waveDescriptors}
            onUnlock={handleUnlock}
          />
        ) : (
          <MainPortfolio
            key="portfolio"
            data={viewModel}
            onReplayIntro={handleReplayIntro}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
