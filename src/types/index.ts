export type Language = 'en' | 'ru';

export interface Feature {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  cta: string;
  demo: string;
}

export interface FeaturesContent {
  title: string;
  items: Feature[];
}

export interface HowItWorksContent {
  title: string;
  steps: HowItWorksStep[];
}

export interface BenefitsContent {
  title: string;
  items: string[];
}

export interface CTAContent {
  title: string;
  subtitle: string;
  button: string;
}

export interface LanguageContent {
  title: string;
  subtitle: string;
  hero: HeroContent;
  features: FeaturesContent;
  howItWorks: HowItWorksContent;
  benefits: BenefitsContent;
  cta: CTAContent;
}

export interface Content {
  en: LanguageContent;
  ru: LanguageContent;
}

export interface AssistantStatus {
  isActive: boolean;
  message: string;
}
