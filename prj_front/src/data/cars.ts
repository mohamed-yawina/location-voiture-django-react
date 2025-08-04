import { CarType } from '../types';

export const carsData: CarType[] = [
  {
    id: '1',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2023,
    category: 'luxury',
    image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    gallery: [
      'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/350813/pexels-photo-350813.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    ],
    description: 'Experience luxury and performance with the Mercedes-Benz C-Class. This elegant sedan combines sophisticated design with advanced technology for an unforgettable driving experience.',
    features: ['Leather Seats', 'Navigation System', 'Bluetooth', 'Backup Camera', 'Heated Seats', 'Sunroof'],
    pricePerDay: 120,
    deposit: 500,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    mpg: 28,
    seats: 5,
    luggage: 3,
    isPromotion: true,
    availableDates: 'Available from Jul 15 - Aug 30',
    rating: 4.8,
    reviews: [
      {
        id: '101',
        userName: 'Sophie Martin',
        rating: 5,
        date: '2023-06-15',
        comment: 'Absolutely loved this car! It was incredibly comfortable and luxurious. The technology was easy to use and made the journey even better.'
      },
      {
        id: '102',
        userName: 'Thomas Dubois',
        rating: 4.5,
        date: '2023-05-22',
        comment: 'Great car, smooth drive. Only minor issue was that the navigation system was a bit confusing at first, but overall a wonderful experience.'
      }
    ]
  },
  {
    id: '2',
    make: 'BMW',
    model: '3 Series',
    year: 2023,
    category: 'luxury',
    image: 'https://images.pexels.com/photos/100650/pexels-photo-100650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    gallery: [
      'https://images.pexels.com/photos/892522/pexels-photo-892522.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/909907/pexels-photo-909907.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/707046/pexels-photo-707046.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    ],
    description: 'The BMW 3 Series delivers a perfect blend of sporty performance and luxury comfort. With its responsive handling and premium interior, this car makes every journey enjoyable.',
    features: ['Leather Seats', 'Navigation System', 'Bluetooth', 'Parking Sensors', 'Climate Control', 'Premium Sound System'],
    pricePerDay: 115,
    deposit: 500,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    mpg: 30,
    seats: 5,
    luggage: 3,
    isPromotion: false,
    availableDates: 'Available from Jul 10 - Sep 5',
    rating: 4.7
  },
  {
    id: '3',
    make: 'Toyota',
    model: 'Corolla',
    year: 2023,
    category: 'economy',
    image: 'https://images.pexels.com/photos/170740/pexels-photo-170740.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'The reliable Toyota Corolla offers excellent fuel efficiency and comfortable driving experience. Perfect for city trips and longer journeys alike.',
    features: ['Bluetooth', 'Backup Camera', 'USB Ports', 'Cruise Control', 'Lane Departure Warning'],
    pricePerDay: 65,
    deposit: 300,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    mpg: 35,
    seats: 5,
    luggage: 2,
    isPromotion: false,
    availableDates: 'Available from Jul 1 - Aug 31',
    rating: 4.5
  },
  {
    id: '4',
    make: 'Volkswagen',
    model: 'Golf',
    year: 2023,
    category: 'compact',
    image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'The Volkswagen Golf combines practicality with driving pleasure. This versatile hatchback offers plenty of space and modern features.',
    features: ['Touchscreen Infotainment', 'Apple CarPlay', 'Android Auto', 'Bluetooth', 'Dual-Zone Climate Control'],
    pricePerDay: 75,
    deposit: 300,
    transmission: 'Manual',
    fuelType: 'Gasoline',
    mpg: 32,
    seats: 5,
    luggage: 2,
    isPromotion: true,
    availableDates: 'Available from Jul 5 - Sep 15',
    rating: 4.6
  },
  {
    id: '5',
    make: 'Audi',
    model: 'Q5',
    year: 2023,
    category: 'suv',
    image: 'https://images.pexels.com/photos/1104768/pexels-photo-1104768.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    gallery: [
      'https://images.pexels.com/photos/258083/pexels-photo-258083.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    ],
    description: 'The Audi Q5 offers luxurious comfort combined with SUV versatility. Perfect for family trips or business travel with extra space and premium features.',
    features: ['Leather Seats', 'Navigation System', 'Panoramic Sunroof', 'Power Liftgate', 'Premium Sound System', 'All-Wheel Drive'],
    pricePerDay: 150,
    deposit: 600,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    mpg: 25,
    seats: 5,
    luggage: 4,
    isPromotion: false,
    availableDates: 'Available from Jul 10 - Aug 25',
    rating: 4.9
  },
  {
    id: '6',
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    category: 'electric',
    image: 'https://images.pexels.com/photos/12322650/pexels-photo-12322650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Experience the future of driving with the Tesla Model 3. This all-electric vehicle combines high performance with zero emissions and cutting-edge technology.',
    features: ['Autopilot', 'Large Touchscreen Display', 'Premium Sound System', 'Glass Roof', 'Supercharger Access'],
    pricePerDay: 140,
    deposit: 700,
    transmission: 'Automatic',
    fuelType: 'Electric',
    mpg: 0, // Electric range instead of MPG
    seats: 5,
    luggage: 2,
    isPromotion: true,
    availableDates: 'Available from Jul 1 - Sep 1',
    rating: 4.9
  },
  {
    id: '7',
    make: 'Ford',
    model: 'Mustang',
    year: 2023,
    category: 'sports',
    image: 'https://images.pexels.com/photos/2127733/pexels-photo-2127733.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Feel the power and experience the thrill of driving the iconic Ford Mustang. With its powerful engine and distinctive style, it\'s the perfect choice for those seeking excitement.',
    features: ['Leather Seats', 'Premium Sound System', 'Backup Camera', 'Keyless Entry', 'Performance Package'],
    pricePerDay: 130,
    deposit: 700,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    mpg: 22,
    seats: 4,
    luggage: 2,
    isPromotion: false,
    availableDates: 'Available from Jul 15 - Aug 20',
    rating: 4.7
  },
  {
    id: '8',
    make: 'Honda',
    model: 'Civic',
    year: 2023,
    category: 'economy',
    image: 'https://images.pexels.com/photos/9252387/pexels-photo-9252387.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'The Honda Civic offers reliable performance and fuel efficiency at an affordable price. This practical sedan is comfortable, spacious, and ideal for everyday driving.',
    features: ['Touchscreen Display', 'Bluetooth', 'Backup Camera', 'USB Ports', 'Lane Keeping Assist'],
    pricePerDay: 60,
    deposit: 300,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    mpg: 36,
    seats: 5,
    luggage: 2,
    isPromotion: false,
    availableDates: 'Available from Jul 1 - Sep 30',
    rating: 4.4
  }
];

export const getCarById = (id: string): CarType | undefined => {
  return carsData.find(car => car.id === id);
};

export const filterCars = (filters: any): CarType[] => {
  let filteredCars = [...carsData];
  
  // Filter by category
  if (filters.category && filters.category.length > 0) {
    filteredCars = filteredCars.filter(car => 
      filters.category.includes(car.category)
    );
  }
  
  // Filter by price range
  if (filters.priceRange && filters.priceRange.length === 2) {
    filteredCars = filteredCars.filter(car => 
      car.pricePerDay >= filters.priceRange[0] && 
      car.pricePerDay <= filters.priceRange[1]
    );
  }
  
  // Filter by transmission
  if (filters.transmission && filters.transmission.length > 0) {
    filteredCars = filteredCars.filter(car => 
      filters.transmission.includes(car.transmission.toLowerCase())
    );
  }
  
  // Filter by features
  if (filters.features && filters.features.length > 0) {
    filteredCars = filteredCars.filter(car => {
      // Check if the car has any of the selected features
      return filters.features.some((feature: string) => 
        car.features.some(carFeature => 
          carFeature.toLowerCase().replace(' ', '_') === feature
        )
      );
    });
  }
  
  return filteredCars;
};