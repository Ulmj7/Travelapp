import React from 'react';
import { Star, MapPin, Clock } from 'lucide-react';
import { Trip } from '../types';
import { Button } from './Button';

interface TripCardProps {
  trip: Trip;
  onClick: (tripId: string) => void;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, onClick }) => {
  return (
    <div 
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:shadow-xl border border-neutral-100 cursor-pointer"
      onClick={() => onClick(trip.id)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={trip.image} 
          alt={trip.title} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-neutral-900 backdrop-blur-sm shadow-sm">
          ${trip.price}
        </div>
      </div>
      
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-primary-600 uppercase tracking-wider">
          {trip.category}
        </div>
        
        <h3 className="mt-2 text-lg font-bold text-neutral-900 line-clamp-1">{trip.title}</h3>
        
        <div className="mt-2 flex items-center text-sm text-neutral-500">
          <MapPin className="mr-1 h-4 w-4 text-neutral-400" />
          {trip.location}
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-secondary-500 text-secondary-500" />
            <span className="text-sm font-medium text-neutral-900">{trip.rating}</span>
            <span className="text-xs text-neutral-400">({trip.reviews})</span>
          </div>
          <div className="flex items-center text-sm text-neutral-500">
            <Clock className="mr-1 h-4 w-4" />
            {trip.duration}
          </div>
        </div>

        <div className="mt-6">
          <Button variant="outline" size="sm" className="w-full group-hover:bg-primary-50 group-hover:text-primary-700 group-hover:border-primary-200">
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};