import React from 'react';
import { motion } from 'framer-motion';
import { CTAContent } from '../../types';

interface CTAProps {
  content: CTAContent;
}

export const CTA: React.FC<CTAProps> = ({ content }) => {
  return (
    <section className="py-20 bg-hotel-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {content.title}
          </h2>
          <p className="text-xl text-hotel-100 mb-8 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
          <button className="bg-white text-hotel-600 hover:bg-gray-50 font-semibold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105">
            {content.button}
          </button>
        </motion.div>
      </div>
    </section>
  );
};
