import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, CheckCircle } from 'lucide-react';
import axios from 'axios';


interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  pricePerDay: number;
  available: boolean;
  image: string;
  category: string;
  transmission: string;
  fuelType: string;
  deposit: number;
}

interface BookingFormData {
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  pickupLocation: string;
  returnLocation: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  address: string;
  paymentMethod: string;
}

const BookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [bookingComplete, setBookingComplete] = useState<boolean>(false);
  const [bookingData, setBookingData] = useState<BookingFormData | null>(null);
  const [currentStep, setCurrentStep] = useState<'rental-details' | 'personal-info'>('rental-details');

  const queryParams = new URLSearchParams(location.search);
  const initialPickupDate = queryParams.get('pickup') || '';
  const initialReturnDate = queryParams.get('return') || '';

  const fetchCarDetails = useCallback(async (carId: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`http://127.0.0.1:8000/api/voitures/${carId}/`);
      const carData = response.data.voiture;

      if (!carData) {
        throw new Error('Car not found');
      }

      const formattedCar: Car = {
        id: carData.id,
        make: carData.marque || 'Unknown',
        model: carData.modele || 'Unknown',
        year: carData.annee || 0,
        licensePlate: carData.immatriculation || 'N/A',
        pricePerDay: carData.prix || 0,
        available: carData.disponible || false,
        image: carData.image ? `http://127.0.0.1:8000${carData.image}` : '/placeholder-car.jpg',
        category: carData.category || 'Standard',
        transmission: carData.transmission || 'Automatic',
        fuelType: carData.fuelType || 'Gasoline',
        deposit: 500,
      };

      if (!formattedCar.available) {
        setError('This car is not available for booking at the moment.');
      }

      setCar(formattedCar);
    } catch (error) {
      console.error('Error fetching car details:', error);
      setError('Failed to load car details. Please try again later.');
      navigate('/cars');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    document.title = bookingComplete
      ? 'Booking Confirmed | Premier Car Rentals'
      : 'Book Your Car | Premier Car Rentals';

    if (id) {
      fetchCarDetails(id);
    } else {
      setError('Invalid car ID.');
      navigate('/cars');
    }
  }, [id, navigate, bookingComplete, fetchCarDetails]);

  const calculateTotalCost = (): number => {
    if (!bookingData || !car) return 0;

    const pickupDate = new Date(bookingData.pickupDate);
    const returnDate = new Date(bookingData.returnDate);
    const days = Math.ceil((returnDate.getTime() - pickupDate.getTime()) / (1000 * 60 * 60 * 24));
    return (car.pricePerDay * (days > 0 ? days : 1)) + car.deposit;
  };

const handlePersonalDetailsSubmit = async (
  personalData: Pick<BookingFormData, 'email' | 'phone' | 'firstName' | 'lastName' | 'address' | 'paymentMethod'>
) => {
  if (!bookingData || !car) return;

  setLoading(true);

  // Fusionner les données de réservation avec les infos personnelles
  const completeBookingData = {
    ...bookingData,
    ...personalData,
  };
  setBookingData(completeBookingData);

  try {
    // Étape 1 : Récupérer ou créer le client
    let clientId: number;

    try {
      const userResponse = await axios.get(
        `http://127.0.0.1:8000/api/users/?email=${encodeURIComponent(completeBookingData.email)}`
      );

      if (userResponse.data.users?.length > 0) {
        // L'utilisateur existe déjà
        clientId = userResponse.data.users[0].id;
      } else {
        // L'utilisateur n'existe pas, on le crée
        const newUserResponse = await axios.post('http://127.0.0.1:8000/api/users/create/', {
          nom: completeBookingData.lastName,
          prenom: completeBookingData.firstName,
          email: completeBookingData.email,
          telephone: completeBookingData.phone,
          adresse: completeBookingData.address,
          mot_de_passe: 'default_password', // à sécuriser en prod
          usertype: false, // utilisateur classique
        });

        clientId = newUserResponse.data.id;
      }
    } catch (err) {
      console.error('Erreur lors du traitement du client :', err);
      throw new Error('Échec du traitement du compte client');
    }

    // Étape 2 : Calcul du montant total
    const startDate = new Date(completeBookingData.startDate);
    const endDate = new Date(completeBookingData.endDate);
    const durationInDays = Math.ceil(
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    const totalAmount = durationInDays * car.prix_journalier;

    // Étape 3 : Créer la réservation
    const reservationData = {
      voiture: car.id,
      date_debut: completeBookingData.startDate,
      date_fin: completeBookingData.endDate,
      montant_total: totalAmount,
      statut: 'en attente',
      mode_paiement: completeBookingData.paymentMethod,
      client: clientId,
    };

    await axios.post('http://127.0.0.1:8000/api/reservations/create/', reservationData);

    // Tu peux ici déclencher une confirmation, redirection, etc.
    console.log('Réservation créée avec succès');
  } catch (error) {
    console.error('Erreur lors de la création de la réservation :', error);
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <div className="container mx-auto py-16 flex justify-center">
        <div className="animate-pulse max-w-3xl w-full">
          <div className="h-8 bg-gray-200 rounded-md w-64 mb-4"></div>
          <div className="h-96 bg-gray-200 rounded-lg w-full mb-4"></div>
          <div className="h-4 bg-gray-200 rounded-md w-full mb-2"></div>
          <div className="h-4 bg-gray-200 rounded-md w-full mb-2"></div>
          <div className="h-4 bg-gray-200 rounded-md w-2/3"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Error</h2>
        <p className="mb-8 text-gray-600">{error}</p>
        <Link to="/cars" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
          Browse All Cars
        </Link>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="container mx-auto py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Car Not Found</h2>
        <p className="mb-8 text-gray-600">The car you're trying to book does not exist or has been removed.</p>
        <Link to="/cars" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
          Browse All Cars
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {!bookingComplete && (
          <div className="mb-6">
            <Link to={`/cars/${id}`} className="inline-flex items-center text-blue-600 hover:text-blue-700">
              <ChevronLeft size={16} className="mr-1" />
              <span>Back to Car Details</span>
            </Link>
          </div>
        )}

        {bookingComplete ? (
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 text-green-500 mb-4">
                <CheckCircle size={32} />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">Booking Confirmed!</h1>
              <p className="text-gray-600">
                Your reservation for the {car.make} {car.model} has been successfully confirmed.
              </p>
            </div>

            <div className="border-t border-b border-gray-200 py-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-4">Booking Details</h3>
                  <div className="space-y-2">
                    <p className="flex justify-between">
                      <span className="text-gray-500">Pickup Date:</span>
                      <span className="font-medium">{bookingData?.pickupDate}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-gray-500">Pickup Time:</span>
                      <span className="font-medium">{bookingData?.pickupTime}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-gray-500">Return Date:</span>
                      <span className="font-medium">{bookingData?.returnDate}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-gray-500">Return Time:</span>
                      <span className="font-medium">{bookingData?.returnTime}</span>
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">Personal Details</h3>
                  <div className="space-y-2">
                    <p className="flex justify-between">
                      <span className="text-gray-500">Name:</span>
                      <span className="font-medium">{bookingData?.firstName} {bookingData?.lastName}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-gray-500">Email:</span>
                      <span className="font-medium">{bookingData?.email}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-gray-500">Phone:</span>
                      <span className="font-medium">{bookingData?.phone}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-gray-500">Payment Method:</span>
                      <span className="font-medium">{bookingData?.paymentMethod}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mb-8">
              <p className="text-gray-600 mb-2">
                A confirmation email has been sent to {bookingData?.email}
              </p>
              <p className="text-gray-600">
                Booking Reference: <span className="font-semibold">PCR-{Math.floor(100000 + Math.random() * 900000)}</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
                Return to Home
              </Link>
              <button
                onClick={() => window.print()}
                className="border border-gray-300 px-6 py-2 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Print Details
              </button>
            </div>
          </div>
        ) : currentStep === 'rental-details' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-6">Rental Details</h2>
                 
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>

                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={car.image}
                    alt={`${car.make} ${car.model}`}
                    className="w-24 h-16 object-cover rounded"
                    onError={(e) => (e.currentTarget.src = '/placeholder-car.jpg')}
                  />
                  <div>
                    <div className="font-medium">{car.make} {car.model}</div>
                    <div className="text-sm text-gray-500">Year: {car.year}</div>
                  </div>
                </div>

                <div className="border-t border-b border-gray-200 py-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Daily Rate:</span>
                    <span className="font-medium">{car.pricePerDay} MAD/day</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Security Deposit:</span>
                    <span className="font-medium">{car.deposit} MAD</span>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex items-start space-x-2">
                    <CheckCircle size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Free cancellation up to 48 hours before pickup</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Basic insurance included</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Unlimited mileage</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>24/7 roadside assistance</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-6">Personal Information</h2>
                
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>

                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={car.image}
                    alt={`${car.make} ${car.model}`}
                    className="w-24 h-16 object-cover rounded"
                    onError={(e) => (e.currentTarget.src = '/placeholder-car.jpg')}
                  />
                  <div>
                    <div className="font-medium">{car.make} {car.model}</div>
                    <div className="text-sm text-gray-500">Year: {car.year}</div>
                  </div>
                </div>

                <div className="border-t border-b border-gray-200 py-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Pickup Date:</span>
                    <span className="font-medium">{bookingData?.pickupDate}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Return Date:</span>
                    <span className="font-medium">{bookingData?.returnDate}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Daily Rate:</span>
                    <span className="font-medium">{car.pricePerDay} MAD</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Security Deposit:</span>
                    <span className="font-medium">{car.deposit} MAD</span>
                  </div>
                </div>

                <div className="flex justify-between font-semibold text-lg">
                  <span>Total:</span>
                  <span>{calculateTotalCost()} MAD</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPage;