import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Fuel, Cog, Star } from 'lucide-react';
import { CarType } from '../../types';

interface CarCardProps {
  car: CarType;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  return (
    <div className="card group h-full flex flex-col">
      {/* Image container */}
      <div className="relative overflow-hidden">
        <div className="aspect-video bg-secondary-100">
          <img 
            src={car.image} 
            alt={`${car.make} ${car.model}`} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        
        {car.isPromotion && (
          <div className="absolute top-4 left-4 badge-accent">
            Special Offer
          </div>
        )}
        
        {car.rating && (
          <div className="absolute top-4 right-4 flex items-center space-x-1 bg-white bg-opacity-90 text-secondary-900 px-2 py-1 rounded-md text-sm font-medium">
            <Star size={16} className="text-accent-500 fill-accent-500" />
            <span>{car.rating}</span>
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="flex flex-col flex-grow p-5">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-lg font-semibold text-secondary-900">
              {car.make} {car.model}
            </h3>
            <p className="text-secondary-500 text-sm">{car.category}</p>
          </div>
          <div className="text-right">
            <div className="text-primary-600 font-semibold">${car.pricePerDay}</div>
            <div className="text-secondary-500 text-sm">per day</div>
          </div>
        </div>
        
        {/* Features */}
        <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-4 text-sm">
          <div className="flex items-center space-x-2">
            <Users size={16} className="text-secondary-500" />
            <span>{car.seats} Seats</span>
          </div>
          <div className="flex items-center space-x-2">
            <Fuel size={16} className="text-secondary-500" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Cog size={16} className="text-secondary-500" />
            <span>{car.transmission}</span>
          </div>
        </div>
        
        {/* Available Dates */}
        <div className="text-sm text-secondary-600 mb-4 mt-auto">
          <span>Available: {car.availableDates}</span>
        </div>
        
        {/* Actions */}
        <div className="flex items-center space-x-3">
          <Link to={`/cars/${car.id}`} className="btn-primary flex-grow">
            View Details
          </Link>
          <Link to={`/booking/${car.id}`} className="btn-outline">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;