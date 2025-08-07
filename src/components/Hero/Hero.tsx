import React from 'react';
import { motion } from 'framer-motion';
import { MicrophoneIcon, PhoneIcon } from '@heroicons/react/24/outline';
import { HeroContent, Language } from '../../types';
import { getAssistantStatusMessage } from '../../utils/assistant';

interface HeroProps {
  content: HeroContent;
  language: Language;
  onAssistantClick: () => void;
  isAssistantActive: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  content,
  language,
  onAssistantClick,
  isAssistantActive,
}) => {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            {content.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            {content.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={onAssistantClick}
              className="btn-primary flex items-center space-x-2"
            >
              <MicrophoneIcon className="h-5 w-5" />
              <span>{content.cta}</span>
            </button>

            <button className="btn-secondary flex items-center space-x-2">
              <PhoneIcon className="h-5 w-5" />
              <span>{content.demo}</span>
            </button>
          </motion.div>

          {/* Assistant Status */}
          {isAssistantActive && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg"
            >
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse-slow"></div>
                <span className="text-green-700 font-medium">
                  {getAssistantStatusMessage(language)}
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
