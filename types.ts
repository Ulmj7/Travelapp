export interface Trip {
  id: string;
  title: string;
  location: string;
  price: number;
  duration: string; // e.g., "5 Days"
  rating: number;
  reviews: number;
  image: string;
  category: 'Adventure' | 'Cultural' | 'Relaxation' | 'Luxury';
  description: string;
  highlights: string[];
  availableDates: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  bookings: Booking[];
}

export interface Booking {
  id: string;
  tripId: string;
  tripTitle: string;
  date: string;
  travelers: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  travelerDetails: TravelerDetails;
}

export interface TravelerDetails {
  fullName: string;
  nationality: string;
  passportNumber: string;
  phone: string;
  email: string;
}

export enum PageState {
  HOME = 'HOME',
  SEARCH = 'SEARCH',
  DETAILS = 'DETAILS',
  CHECKOUT = 'CHECKOUT',
  CONFIRMATION = 'CONFIRMATION',
  DASHBOARD = 'DASHBOARD',
  CONTACT = 'CONTACT',
}

export interface SearchFilters {
  query: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
}