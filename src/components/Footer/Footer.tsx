import React from 'react';
import { BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { Language } from '../../types';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  return (
    <footer className="py-12 text-white bg-gray-900">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center items-center mb-4">
            <BuildingOfficeIcon className="w-8 h-8 text-hotel-400" />
            <span className="ml-2 text-xl font-bold">HotelAI</span>
          </div>
          <p className="text-gray-400">
            {language === 'en'
              ? '© 2025 HotelAI. All rights reserved.'
              : '© 2025 HotelAI. Все права защищены.'}
          </p>
        </div>
      </div>
    </footer>
  );
};
