import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, CarFront, ArrowRight, Zap, ShieldCheck, Clock, Search } from 'lucide-react';
import { format } from 'date-fns';
import axios from 'axios';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [pickupDate, setPickupDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [returnDate, setReturnDate] = useState(format(new Date(new Date().setDate(new Date().getDate() + 3)), 'yyyy-MM-dd'));
  const [pickupLocation, setPickupLocation] = useState('');
  const [featuredCars, setFeaturedCars] = useState([]);

  // Fetch cars from API for Featured Cars section
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/voitures/');
        const fetchedCars = response.data.voitures.map(car => ({
          id: car.id,
          make: car.marque,
          model: car.modele,
          year: car.annee,
          pricePerDay: car.prix,
          image: car.image ? `http://127.0.0.1:8000${car.image}` : null,
          available: car.disponible,
          category: car.category || 'N/A',
          transmission: car.transmission || 'N/A',
          features: car.features ? car.features.map((f: any) => f.name) : []
        }));
        setFeaturedCars(fetchedCars.slice(0, 4));
      } catch (error) {
        console.error("Erreur lors du chargement des voitures:", error);
      }
    };
    fetchCars();
  }, []);

  // For animation on scroll
  useEffect(() => {
    const animateElements = () => {
      const elements = document.querySelectorAll('.animate-on-scroll');
      
      elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        const isVisible = (elementTop < window.innerHeight) && (elementBottom > 0);
        
        if (isVisible) {
          element.classList.add('active');
        }
      });
    };
    
    // Run once on load
    animateElements();
    
    // Add scroll event listener
    window.addEventListener('scroll', animateElements);
    
    return () => {
      window.removeEventListener('scroll', animateElements);
    };
  }, []);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/cars?location=${pickupLocation}&pickup=${pickupDate}&return=${returnDate}`);
  };

  return (
    <>
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-r from-secondary-900 to-secondary-800 text-white py-24 md:py-32 overflow-hidden"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Find Your Perfect Ride for Any Journey
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8">
              Luxury, economy, or something in between — we have the right car for you at the best prices
            </p>
            <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 text-secondary-900">
              <form onSubmit={handleSearch}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-secondary-700">
                      Location
                    </label>
                    <div className="relative">
                      <select 
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="input pl-10 select"
                        required
                      >
                        <option value="">Select location</option>
                        <option value="paris_downtown">Paris Downtown</option>
                        <option value="paris_orly">Paris Orly Airport</option>
                        <option value="paris_cdg">Paris Charles de Gaulle Airport</option>
                        <option value="paris_gare_du_nord">Paris Gare du Nord</option>
                      </select>
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" size={18} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-secondary-700">
                      Pick-up Date
                    </label>
                    <div className="relative">
                      <input 
                        type="date" 
                        value={pickupDate}
                        min={format(new Date(), 'yyyy-MM-dd')}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="input pl-10 date-picker-custom"
                        required
                      />
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" size={18} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-secondary-700">
                      Return Date
                    </label>
                    <div className="relative">
                      <input 
                        type="date" 
                        value={returnDate}
                        min={pickupDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="input pl-10 date-picker-custom"
                        required
                      />
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" size={18} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-secondary-700 invisible">
                      Search
                    </label>
                    <button 
                      type="submit" 
                      className="btn-primary w-full h-[42px] flex items-center justify-center"
                    >
                      <Search size={18} className="mr-2" />
                      <span>Search Cars</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Premier Rentals</h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Experience the difference with our premium car rental service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-lg animate-on-scroll">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-600 mb-5">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fast & Easy Booking</h3>
              <p className="text-secondary-600">
                Book your car in minutes with our simple, user-friendly booking system.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg animate-on-scroll">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-100 text-accent-600 mb-5">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Guaranteed</h3>
              <p className="text-secondary-600">
                All our vehicles are regularly maintained and thoroughly cleaned before each rental.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg animate-on-scroll">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success-50 text-success-500 mb-5">
                <CarFront size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Diverse Fleet</h3>
              <p className="text-secondary-600">
                From economy to luxury, we have the perfect car for every occasion and budget.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg animate-on-scroll">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary-100 text-secondary-600 mb-5">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">24/7 Support</h3>
              <p className="text-secondary-600">
                Our customer support team is available around the clock to assist you.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Cars Section */}
      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Cars</h2>
              <p className="text-xl text-secondary-600">
                Explore our selection of premium vehicles
              </p>
            </div>
            <Link to="/cars" className="flex items-center mt-4 md:mt-0 text-primary-600 font-medium hover:text-primary-700 transition-colors group">
              <span>View all cars</span>
              <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCars.length > 0 ? (
              featuredCars.map((car) => (
                <div key={car.id} className="animate-on-scroll">
                  <div className="relative bg-white/90 rounded-2xl shadow-lg overflow-hidden backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:scale-102">
                    {/* Gradient Accent Border */}
                    <div className="absolute inset-0 border-2 border-transparent rounded-2xl bg-gradient-to-r from-secondary-900 to-secondary-800 p-px">
                      <div className="bg-white/95 h-full rounded-2xl"></div>
                    </div>

                    {/* Image Section */}
                    <div className="relative h-48 bg-gray-200 flex items-center justify-center">
                      {car.image ? (
                        <img
                          src={car.image}
                          alt={`${car.make} ${car.model}`}
                          className="max-h-full max-w-full object-contain transition-opacity duration-300 hover:opacity-90"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          <i className="fas fa-car text-5xl"></i>
                        </div>
                      )}
                      {/* Availability Badge */}
                      <span
                        className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                          car.available ? 'bg-primary-600 text-white' : 'bg-secondary-600 text-white'
                        }`}
                      >
                        {car.available ? 'Available' : 'Unavailable'}
                      </span>
                    </div>

                    {/* Content Section */}
                    <div className="p-5 relative z-10">
                      {/* Car Name and Year */}
                      <h3 className="text-xl font-bold text-secondary-900 mb-2 flex items-center">
                        {car.make} {car.model}
                        <span className="ml-2 text-sm font-medium text-secondary-600">({car.year})</span>
                      </h3>

                      {/* Car Details */}
                      <div className="space-y-2 text-sm text-secondary-700">
                        <p>
                          <span className="font-medium">Category:</span>{' '}
                          {car.category.charAt(0).toUpperCase() + car.category.slice(1)}
                        </p>
                        <p>
                          <span className="font-medium">Transmission:</span>{' '}
                          {car.transmission.charAt(0).toUpperCase() + car.transmission.slice(1)}
                        </p>
                        <p>
                          <span className="font-medium">Features:</span>{' '}
                          {car.features.length > 0 ? car.features.join(', ') : 'None'}
                        </p>
                        <p className="text-lg font-semibold text-secondary-900 mt-2">
                          <span>{car.pricePerDay} MAD</span>
                          <span className="text-sm font-normal text-secondary-600"> /day</span>
                        </p>
                      </div>

                      {/* Book Now Button */}
                      <div className="mt-4">
                        <Link
                          to={`/booking/${car.id}`}
                          className={`block w-full text-center py-2 rounded-lg font-medium transition-colors duration-200 ${
                            car.available
                              ? 'bg-primary-600 text-white hover:bg-primary-700'
                              : 'bg-secondary-300 text-secondary-500 cursor-not-allowed'
                          }`}
                          onClick={(e) => !car.available && e.preventDefault()}
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-secondary-600">
                <p>No featured cars available at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Special Offers Section */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="container-custom">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Special Offers</h2>
            <p className="text-xl text-secondary-600">
              Take advantage of our limited-time deals
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredCars.filter(car => car.pricePerDay < 500).slice(0, 3).map((car) => (
              <div 
                key={car.id} 
                className="relative overflow-hidden rounded-xl shadow-lg group animate-on-scroll"
              >
                <div className="aspect-[16/9]">
                  <img 
                    src={car.image} 
                    alt={`${car.make} ${car.model}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="badge-accent inline-block mb-3">Special Offer</div>
                  <h3 className="text-2xl font-bold mb-2 text-white">{car.make} {car.model}</h3>
                  <p className="mb-4 text-white/80">{car.category.charAt(0).toUpperCase() + car.category.slice(1)}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="block text-3xl font-bold">{car.pricePerDay} MAD</span>
                      <span className="text-white/80">per day</span>
                    </div>
                    <Link 
                      to={`/booking/${car.id}`} 
                      className="btn-accent"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Customer Reviews */}
      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Read about the experiences of our satisfied customers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md animate-on-scroll">
              <div className="flex items-center space-x-1 text-accent-500 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={20} className="fill-accent-500" />
                ))}
              </div>
              <p className="text-secondary-700 mb-6">
                "Excellent service from start to finish. The car was in perfect condition and the staff was very helpful. Will definitely rent again!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-secondary-200 flex items-center justify-center text-secondary-700 font-medium mr-4">
                  SM
                </div>
                <div>
                  <div className="font-medium">Sophie Martin</div>
                  <div className="text-sm text-secondary-500">Paris, France</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md animate-on-scroll">
              <div className="flex items-center space-x-1 text-accent-500 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={20} className="fill-accent-500" />
                ))}
              </div>
              <p className="text-secondary-700 mb-6">
                "I was amazed by how smooth the booking process was. The car was delivered on time and was exactly as advertised. Great experience!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-secondary-200 flex items-center justify-center text-secondary-700 font-medium mr-4">
                  TD
                </div>
                <div>
                  <div className="font-medium">Thomas Dubois</div>
                  <div className="text-sm text-secondary-500">Lyon, France</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md animate-on-scroll">
              <div className="flex items-center space-x-1 text-accent-500 mb-4">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} size={20} className="fill-accent-500" />
                ))}
                <Star size={20} className="text-accent-500" />
              </div>
              <p className="text-secondary-700 mb-6">
                "This was my third time renting with Premier Rentals and as always, the experience was fantastic. The cars are always clean and well-maintained."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-secondary-200 flex items-center justify-center text-secondary-700 font-medium mr-4">
                  CL
                </div>
                <div>
                  <div className="font-medium">Claire Laurent</div>
                  <div className="text-sm text-secondary-500">Marseille, France</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-900 text-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Start Your Journey?</h2>
            <p className="text-xl text-primary-100 mb-8">
              Book your perfect car today and enjoy the freedom of travel on your own terms.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/cars" className="btn-accent py-3 px-8 text-lg">
                Browse Cars
              </Link>
              <Link to="/contact" className="btn bg-white text-primary-900 hover:bg-primary-50 focus:ring-primary-300 py-3 px-8 text-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const Star = (props: any) => {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
};

export default HomePage;