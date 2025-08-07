import {
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import { Content } from '../types';

export const CONTENT: Content = {
  en: {
    title: 'AI Voice Assistant for Hotels',
    subtitle:
      "Transform your hotel's guest experience with intelligent voice AI that speaks multiple languages",
    hero: {
      title: 'Revolutionary AI Voice Assistant',
      subtitle:
        'Enhance guest satisfaction with 24/7 intelligent voice support in multiple languages',
      cta: 'Talk to the Assistant',
      demo: 'Watch Demo',
    },
    features: {
      title: 'Why Choose Our AI Assistant?',
      items: [
        {
          icon: GlobeAltIcon,
          title: 'Multi-Language Support',
          description: 'Speaks fluently in English, Russian, Spanish, and more',
        },
        {
          icon: ClockIcon,
          title: '24/7 Availability',
          description: 'Always ready to assist your guests, day or night',
        },
        {
          icon: ChatBubbleLeftRightIcon,
          title: 'Natural Conversations',
          description: 'Advanced NLP for human-like interactions',
        },
        {
          icon: ShieldCheckIcon,
          title: 'Secure & Private',
          description: 'Enterprise-grade security for guest data protection',
        },
      ],
    },
    howItWorks: {
      title: 'How It Works',
      steps: [
        {
          number: '01',
          title: 'Easy Integration',
          description: 'Seamlessly integrate with your existing hotel systems',
        },
        {
          number: '02',
          title: 'Smart Learning',
          description: "AI learns your hotel's specific services and policies",
        },
        {
          number: '03',
          title: 'Guest Interaction',
          description:
            'Guests can ask questions, make requests, and get instant help',
        },
      ],
    },
    benefits: {
      title: 'Benefits for Your Hotel',
      items: [
        'Reduce front desk workload by 60%',
        'Improve guest satisfaction scores',
        'Handle multiple languages effortlessly',
        'Scale operations without additional staff',
        'Provide instant responses to common queries',
        'Integrate with booking and room service systems',
      ],
    },
    cta: {
      title: 'Ready to Transform Your Hotel?',
      subtitle: 'Join hundreds of hotels already using our AI voice assistant',
      button: 'Get Started Today',
    },
  },
  ru: {
    title: 'ИИ Голосовой Ассистент для Отелей',
    subtitle:
      'Трансформируйте опыт гостей вашего отеля с помощью интеллектуального голосового ИИ, говорящего на нескольких языках',
    hero: {
      title: 'Революционный Голосовой ИИ Ассистент',
      subtitle:
        'Повысьте удовлетворенность гостей с помощью круглосуточной интеллектуальной голосовой поддержки на нескольких языках',
      cta: 'Поговорить с Ассистентом',
      demo: 'Смотреть Демо',
    },
    features: {
      title: 'Почему Выбирают Нашего ИИ Ассистента?',
      items: [
        {
          icon: GlobeAltIcon,
          title: 'Поддержка Множества Языков',
          description:
            'Свободно говорит на английском, русском, испанском и других языках',
        },
        {
          icon: ClockIcon,
          title: 'Доступность 24/7',
          description: 'Всегда готов помочь вашим гостям, днем и ночью',
        },
        {
          icon: ChatBubbleLeftRightIcon,
          title: 'Естественные Разговоры',
          description: 'Продвинутый NLP для человеческих взаимодействий',
        },
        {
          icon: ShieldCheckIcon,
          title: 'Безопасность и Конфиденциальность',
          description: 'Корпоративная безопасность для защиты данных гостей',
        },
      ],
    },
    howItWorks: {
      title: 'Как Это Работает',
      steps: [
        {
          number: '01',
          title: 'Простая Интеграция',
          description: 'Безупречная интеграция с существующими системами отеля',
        },
        {
          number: '02',
          title: 'Умное Обучение',
          description:
            'ИИ изучает специфические услуги и политики вашего отеля',
        },
        {
          number: '03',
          title: 'Взаимодействие с Гостями',
          description:
            'Гости могут задавать вопросы, делать запросы и получать мгновенную помощь',
        },
      ],
    },
    benefits: {
      title: 'Преимущества для Вашего Отеля',
      items: [
        'Снижение нагрузки на стойку регистрации на 60%',
        'Улучшение показателей удовлетворенности гостей',
        'Легкое обслуживание на нескольких языках',
        'Масштабирование операций без дополнительного персонала',
        'Мгновенные ответы на типичные запросы',
        'Интеграция с системами бронирования и обслуживания номеров',
      ],
    },
    cta: {
      title: 'Готовы Трансформировать Ваш Отель?',
      subtitle:
        'Присоединяйтесь к сотням отелей, уже использующих нашего голосового ИИ ассистента',
      button: 'Начать Сегодня',
    },
  },
};
