import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Users, Fuel, Cog, Luggage, Calendar, ArrowLeft, ArrowRight, ThumbsUp, Star } from 'lucide-react';
import axios from 'axios';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';

const CarDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [car, setCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [pickupDate, setPickupDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [returnDate, setReturnDate] = useState(format(new Date(new Date().setDate(new Date().getDate() + 3)), 'yyyy-MM-dd'));

  const { user } = useAuth();
  useEffect(() => {
    if (car) {
      document.title = `${car.make} ${car.model} | Premier Car Rentals`;
    }
  }, [car]);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/voitures/');
        const carData = response.data.voitures.find((car: any) => car.id.toString() === id);
        if (carData) {
          const mappedCar = {
            id: carData.id,
            make: carData.marque,
            model: carData.modele,
            year: carData.annee,
            pricePerDay: carData.prix,
            image: carData.image ? `http://127.0.0.1:8000${carData.image}` : null,
            available: carData.disponible,
            rating: null,
            transmission: null,
            features: [],
            category: null,
            description: 'A reliable and stylish vehicle perfect for your next journey.',
            seats: 5,
            fuelType: 'Petrol',
            luggage: 2,
            availableDates: 'Available for booking',
            deposit: 300,
            gallery: [],
            reviews: []
          };
          setCar(mappedCar);
        } else {
          navigate('/cars');
        }
      } catch (error) {
        console.error('Erreur lors du chargement de la voiture:', error);
        navigate('/cars');
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id, navigate]);


const handleBooking = async () => {
  if (!car?.available) {
    alert("Cette voiture n'est pas disponible.");
    return;
  }

  const token = localStorage.getItem('token');
  if (!token) {
    navigate('/login');
    return;
  }

  if (!user?.id) {
    alert("Utilisateur non connecté.");
    return;
  }

  try {
    const startDate = new Date(pickupDate);
    const endDate = new Date(returnDate);
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24));

    if (days <= 0) {
      alert("La date de retour doit être après la date de départ.");
      return;
    }

    const totalPrice = days * car.pricePerDay;

    // 1. Créer la réservation dans ton backend
    const response = await axios.post(
      'http://127.0.0.1:8000/api/reservations/create/',
      {
        voiture: car.id,
        client: user.id,
        date_debut: pickupDate,
        date_fin: returnDate,
        montant_total: totalPrice
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.status === 201) {
      // 2. Rediriger vers Stripe Checkout
      const checkoutRes = await fetch('http://127.0.0.1:8000/api/create-checkout-session/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          amount: totalPrice , // Stripe utilise les centimes
          reservation_id: response.data.id, // optionnel
          user_id: user.id ,// optionnel
          email: user.email,
        })
      });

      const checkoutData = await checkoutRes.json();

      if (checkoutData.url) {
        window.location.href = checkoutData.url; // 🔁 Redirection vers Stripe Checkout
      } else {
        alert("Erreur lors de la création de la session de paiement.");
      }
    } else {
      alert('Une erreur est survenue lors de la réservation.');
    }
  } catch (error) {
    console.error("Booking failed:", error);
    if (error.response?.status === 401) {
      alert("Session expirée. Veuillez vous reconnecter.");
      navigate('/login');
    } else if (error.response?.data?.client) {
      alert("Erreur : champ client requis.");
    } else {
      alert("Une erreur est survenue. Veuillez réessayer.");
    }
  }
};



  if (loading) {
    return (
      <div className="container mx-auto py-16 flex justify-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded-md w-64 mb-4"></div>
          <div className="h-96 bg-gray-200 rounded-lg w-full mb-4"></div>
          <div className="h-4 bg-gray-200 rounded-md w-full mb-2"></div>
          <div className="h-4 bg-gray-200 rounded-md w-full mb-2"></div>
          <div className="h-4 bg-gray-200 rounded-md w-2/3"></div>
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="container mx-auto py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Car Not Found</h2>
        <p className="mb-8 text-gray-600">The car you're looking for does not exist or has been removed.</p>
        <Link to="/cars" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Browse All Cars
        </Link>
      </div>
    );
  }

  const images = car.gallery.length > 0 ? [car.image, ...car.gallery] : [car.image];

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link to="/cars" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
            <ChevronLeft size={16} className="mr-1" />
            <span>Back to Cars</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
              <div className="relative aspect-video">
                <img 
                  src={images[activeImage]} 
                  alt={`${car.make} ${car.model}`} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                {images.length > 1 && (
                  <>
                    <button 
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-75 hover:bg-opacity-90 rounded-full p-2 text-gray-800 transition-all"
                      onClick={() => setActiveImage((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                      aria-label="Previous image"
                    >
                      <ArrowLeft size={20} />
                    </button>
                    <button 
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-75 hover:bg-opacity-90 rounded-full p-2 text-gray-800 transition-all"
                      onClick={() => setActiveImage((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                      aria-label="Next image"
                    >
                      <ArrowRight size={20} />
                    </button>
                  </>
                )}
              </div>
              {images.length > 1 && (
                <div className="flex p-2 overflow-x-auto space-x-2">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`flex-shrink-0 w-20 h-14 rounded-md overflow-hidden border-2 transition-all ${
                        activeImage === index ? 'border-blue-500' : 'border-transparent hover:border-blue-300'
                      }`}
                    >
                      <img 
                        src={image} 
                        alt={`${car.make} ${car.model} thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-3">{car.make} {car.model} ({car.year})</h1>
              <div className="flex items-center mb-4">
                <span className="text-sm text-white font-medium bg-blue-600 rounded-full px-3 py-1 mr-2 capitalize">
                  {car.category || 'Standard'}
                </span>
                {car.rating && (
                  <div className="flex items-center text-yellow-500">
                    <Star size={18} className="fill-yellow-500 mr-1" />
                    <span className="font-medium">{car.rating}</span>
                  </div>
                )}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">{car.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="flex flex-col items-center bg-gray-50 p-4 rounded-lg">
                  <Users size={20} className="text-blue-600 mb-2" />
                  <span className="text-sm text-gray-500 mb-1">Passengers</span>
                  <span className="font-medium text-gray-800">{car.seats} Seats</span>
                </div>
                <div className="flex flex-col items-center bg-gray-50 p-4 rounded-lg">
                  <Fuel size={20} className="text-blue-600 mb-2" />
                  <span className="text-sm text-gray-500 mb-1">Fuel Type</span>
                  <span className="font-medium text-gray-800">{car.fuelType}</span>
                </div>
                <div className="flex flex-col items-center bg-gray-50 p-4 rounded-lg">
                  <Cog size={20} className="text-blue-600 mb-2" />
                  <span className="text-sm text-gray-500 mb-1">Transmission</span>
                  <span className="font-medium text-gray-800">{car.transmission || 'Automatic'}</span>
                </div>
                <div className="flex flex-col items-center bg-gray-50 p-4 rounded-lg">
                  <Luggage size={20} className="text-blue-600 mb-2" />
                  <span className="text-sm text-gray-500 mb-1">Luggage</span>
                  <span className="font-medium text-gray-800">{car.luggage} Bags</span>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Features & Amenities</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                  {car.features.length > 0 ? (
                    car.features.map((feature: string, index: number) => (
                      <div key={index} className="flex items-center text-gray-700">
                        <ThumbsUp size={16} className="text-blue-600 mr-2" />
                        <span>{feature}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-600">No features listed.</p>
                  )}
                </div>
              </div>

              {car.reviews && car.reviews.length > 0 && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Customer Reviews</h2>
                  <div className="space-y-6">
                    {car.reviews.map((review: any) => (
                      <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-gray-900">{review.userName}</div>
                          <div className="text-sm text-gray-500">{review.date}</div>
                        </div>
                        <div className="flex items-center mb-3 text-yellow-500">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star 
                              key={star} 
                              size={18} 
                              className={star <= review.rating ? "fill-yellow-500" : "text-gray-300"} 
                            />
                          ))}
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-20">
              <div className="mb-6">
                <div className="text-3xl font-bold text-blue-600">{car.pricePerDay} MAD</div>
                <div className="text-gray-500">per day</div>
              </div>

              <form className="mb-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pickup Date
                  </label>
                  <div className="relative">
                    <input 
                      type="date" 
                      value={pickupDate}
                      min={format(new Date(), 'yyyy-MM-dd')}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg py-2 px-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                    <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Return Date
                  </label>
                  <div className="relative">
                    <input 
                      type="date" 
                      value={returnDate}
                      min={pickupDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg py-2 px-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                    <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  </div>
                </div>

                <button 
                  type="button" 
                  onClick={handleBooking}
                  className={`w-full py-3 rounded-lg transition-colors font-medium ${
                    car?.available 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                  }`}
                  disabled={!car?.available}
                >
                  {car?.available ? 'Book Now' : 'Not Available'}
                </button>
              </form>

              <div className="text-sm text-gray-600">
                <p className="mb-2">
                  <strong className="text-gray-800">Availability:</strong> {car?.available ? car.availableDates : 'Not available'}
                </p>
                <p className="mb-2">
                  <strong className="text-gray-800">Security Deposit:</strong> {car?.deposit || '300'} MAD
                </p>
                <p>
                  <strong className="text-gray-800">Included in the price:</strong> Basic insurance, 24/7 roadside assistance, unlimited mileage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetailsPage;