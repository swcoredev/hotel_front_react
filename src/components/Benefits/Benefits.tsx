import React from 'react';
import { motion } from 'framer-motion';
import {
  StarIcon,
  MicrophoneIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline';
import { BenefitsContent, Language } from '../../types';

interface BenefitsProps {
  content: BenefitsContent;
  language: Language;
}

export const Benefits: React.FC<BenefitsProps> = ({ content, language }) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {content.title}
            </h2>
            <ul className="space-y-4">
              {content.items.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-3"
                >
                  <StarIcon className="h-5 w-5 text-hotel-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-hotel-50 rounded-2xl p-8">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">
                    {language === 'en' ? 'Live Demo' : 'Живое Демо'}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-hotel-100 rounded-full flex items-center justify-center">
                      <MicrophoneIcon className="h-4 w-4 text-hotel-600" />
                    </div>
                    <div className="bg-gray-100 rounded-lg px-3 py-2">
                      <span className="text-sm">
                        {language === 'en'
                          ? 'Hello, I need help with my reservation'
                          : 'Привет, мне нужна помощь с бронированием'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 justify-end">
                    <div className="bg-hotel-600 text-white rounded-lg px-3 py-2">
                      <span className="text-sm">
                        {language === 'en'
                          ? 'I can help you with that right away!'
                          : 'Я могу помочь вам прямо сейчас!'}
                      </span>
                    </div>
                    <div className="w-8 h-8 bg-hotel-600 rounded-full flex items-center justify-center">
                      <ChatBubbleLeftRightIcon className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
