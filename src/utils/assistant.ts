import { Language } from '../types';

export const getAssistantStatusMessage = (language: Language): string => {
  return language === 'en'
    ? 'Assistant is listening...'
    : 'Ассистент слушает...';
};

export const simulateAssistantActivation = (): Promise<void> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });
};
