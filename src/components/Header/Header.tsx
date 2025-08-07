import React from 'react';
import { BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { Language } from '../../types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
}) => {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <BuildingOfficeIcon className="h-8 w-8 text-hotel-600" />
            <span className="ml-2 text-xl font-bold text-gray-900">
              HotelAI
            </span>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                language === 'en'
                  ? 'bg-hotel-100 text-hotel-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange('ru')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                language === 'ru'
                  ? 'bg-hotel-100 text-hotel-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              RU
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
