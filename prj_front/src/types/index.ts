export interface CarType {
  id: string;
  make: string;
  model: string;
  year: number;
  category: string;
  image: string;
  gallery?: string[];
  description: string;
  features: string[];
  pricePerDay: number;
  deposit?: number;
  transmission: string;
  fuelType: string;
  mpg?: number;
  seats: number;
  luggage?: number;
  isPromotion?: boolean;
  availableDates: string;
  rating?: number;
  reviews?: ReviewType[];
}

export interface ReviewType {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface LocationType {
  id: string;
  name: string;
  address: string;
  city: string;
  workingHours: string;
  phone: string;
}

export interface BookingType {
  id: string;
  carId: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  pickupLocation: string;
  returnLocation: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice: number;
}