import type { PortfolioLanguage } from '@/lib/portfolio-language';

export type InterestLanguage = PortfolioLanguage;

export type InterestContent = {
  heading: string;
  introduction: string;
  cardDescription: string;
  items: {
    id: 'guitar' | 'sport' | 'drawing';
    label: string;
    alt: string;
  }[];
};

export const interestContent: Record<InterestLanguage, InterestContent> = {
  en: {
    heading: 'Interests',
    introduction: 'A few things I enjoy when I step away from my studies.',
    cardDescription: 'I really enjoy doing this.',
    items: [
      { id: 'guitar', label: 'Guitar', alt: 'A musician playing an acoustic guitar' },
      { id: 'sport', label: 'Sport', alt: 'A runner training on a tree-lined path' },
      { id: 'drawing', label: 'Drawing', alt: 'A sketchbook open to a pencil landscape drawing' },
    ],
  },
  ru: {
    heading: 'Интересы',
    introduction: 'В свободное время я играю на гитаре, занимаюсь спортом и рисую.',
    cardDescription: 'Очень люблю этим заниматься',
    items: [
      { id: 'guitar', label: 'Гитара', alt: 'Музыкант играет на акустической гитаре' },
      { id: 'sport', label: 'Спорт', alt: 'Бегун тренируется на дорожке среди деревьев' },
      { id: 'drawing', label: 'Рисование', alt: 'Открытый альбом с пейзажным рисунком карандашом' },
    ],
  },
  kk: {
    heading: 'Қызығушылықтар',
    introduction: 'Бос уақытымда гитара ойнап, спортпен айналысып, сурет саламын.',
    cardDescription: 'Мұнымен айналысқанды өте жақсы көремін.',
    items: [
      { id: 'guitar', label: 'Гитара', alt: 'Музыкант акустикалық гитарада ойнап отыр' },
      { id: 'sport', label: 'Спорт', alt: 'Ағаштармен көмкерілген жолда жаттығып жүрген жүгіруші' },
      { id: 'drawing', label: 'Сурет салу', alt: 'Қарындашпен салынған пейзажы бар ашық сурет дәптері' },
    ],
  },
};
