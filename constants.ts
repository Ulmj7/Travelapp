import { Trip } from './types';

export const MOCK_TRIPS: Trip[] = [
  {
    id: 't1',
    title: 'Mystic Mongolia Expedition',
    location: 'Ulaanbaatar, Mongolia',
    price: 1200,
    duration: '7 Days',
    rating: 4.8,
    reviews: 124,
    image: 'https://picsum.photos/800/600?random=1',
    category: 'Adventure',
    description: 'Experience the vast steppes and nomadic culture of Mongolia. Ride horses, sleep in Gers, and explore the Gobi desert.',
    highlights: ['Gobi Desert Tour', 'Nomadic Homestay', 'Eagle Hunting Festival', 'Horseback Riding'],
    availableDates: ['2024-06-15', '2024-07-20', '2024-08-10']
  },
  {
    id: 't2',
    title: 'Bali Island Escape',
    location: 'Bali, Indonesia',
    price: 850,
    duration: '5 Days',
    rating: 4.9,
    reviews: 350,
    image: 'https://picsum.photos/800/600?random=2',
    category: 'Relaxation',
    description: 'Relax on pristine beaches, visit ancient temples, and enjoy world-class spa treatments in the heart of Bali.',
    highlights: ['Ubud Monkey Forest', 'Tanah Lot Temple', 'Beach Club Access', 'Traditional Balinese Massage'],
    availableDates: ['2024-05-10', '2024-09-12', '2024-12-05']
  },
  {
    id: 't3',
    title: 'Swiss Alps Ski Adventure',
    location: 'Zermatt, Switzerland',
    price: 2500,
    duration: '6 Days',
    rating: 4.7,
    reviews: 89,
    image: 'https://picsum.photos/800/600?random=3',
    category: 'Luxury',
    description: 'Premium skiing experience in the Swiss Alps with views of the Matterhorn. Includes 5-star accommodation.',
    highlights: ['Ski Pass Included', 'Luxury Chalet Stay', 'Helicopter Tour', 'Fondue Dinner'],
    availableDates: ['2024-01-15', '2024-02-20']
  },
  {
    id: 't4',
    title: 'Kyoto Cultural Immersion',
    location: 'Kyoto, Japan',
    price: 1800,
    duration: '8 Days',
    rating: 4.9,
    reviews: 210,
    image: 'https://picsum.photos/800/600?random=4',
    category: 'Cultural',
    description: 'Immerse yourself in the history of Japan. Visit shrines, participate in tea ceremonies, and walk the philosopher\'s path.',
    highlights: ['Fushimi Inari Shrine', 'Tea Ceremony', 'Geisha District Tour', 'Bamboo Forest'],
    availableDates: ['2024-03-25', '2024-04-10', '2024-11-15']
  }
];

export const APP_NAME = "Travel United";
export const SUPPORT_PHONE = "+1 (555) 123-4567";
export const SUPPORT_EMAIL = "help@travelunited.com";
