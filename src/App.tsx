import React from 'react';
import {
  Header,
  Hero,
  Features,
  HowItWorks,
  Benefits,
  CTA,
  Footer,
} from './components';
import { CONTENT } from './constants/content';
import { useLanguage } from './hooks/useLanguage';
import { useAssistant } from './hooks/useAssistant';

const App: React.FC = () => {
  const { language, switchLanguage } = useLanguage();
  const { isActive, activateAssistant } = useAssistant();

  const currentContent = CONTENT[language];

  return (
    <div className="min-h-screen gradient-bg">
      <Header language={language} onLanguageChange={switchLanguage} />

      <Hero
        content={currentContent.hero}
        language={language}
        onAssistantClick={activateAssistant}
        isAssistantActive={isActive}
      />

      <Features content={currentContent.features} />

      <HowItWorks content={currentContent.howItWorks} />

      <Benefits content={currentContent.benefits} language={language} />

      <CTA content={currentContent.cta} />

      <Footer language={language} />
    </div>
  );
};

export default App;
