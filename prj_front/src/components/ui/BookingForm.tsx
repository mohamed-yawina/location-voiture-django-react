import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, CreditCard, Info } from 'lucide-react';
import { format } from 'date-fns';
import { CarType } from '../../types';

interface BookingFormProps {
  car: CarType;
  onSubmit: (formData: BookingFormData) => void;
}

export interface BookingFormData {
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  pickupLocation: string;
  returnLocation: string;
  name: string;
  email: string;
  phone: string;
  paymentMethod: string;
  additionalServices: string[];
}

const BookingForm: React.FC<BookingFormProps> = ({ car, onSubmit }) => {
  // Get tomorrow's date for pickup and day after for return
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 2);
  
  const [formData, setFormData] = useState<BookingFormData>({
    pickupDate: format(tomorrow, 'yyyy-MM-dd'),
    pickupTime: '10:00',
    returnDate: format(dayAfter, 'yyyy-MM-dd'),
    returnTime: '10:00',
    pickupLocation: 'Paris Downtown',
    returnLocation: 'Paris Downtown',
    name: '',
    email: '',
    phone: '',
    paymentMethod: 'credit_card',
    additionalServices: [],
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [totalDays, setTotalDays] = useState(1);
  const [totalPrice, setTotalPrice] = useState(car.pricePerDay);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData(prev => {
      const updatedServices = checked
        ? [...prev.additionalServices, value]
        : prev.additionalServices.filter(service => service !== value);
      
      return { ...prev, additionalServices: updatedServices };
    });
  };

  const calculateTotalDays = () => {
    const pickupDate = new Date(formData.pickupDate);
    const returnDate = new Date(formData.returnDate);
    const diffTime = returnDate.getTime() - pickupDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const calculateTotalPrice = () => {
    const days = calculateTotalDays();
    let price = car.pricePerDay * days;
    
    // Add price for additional services
    formData.additionalServices.forEach(service => {
      switch(service) {
        case 'insurance':
          price += 15 * days;
          break;
        case 'gps':
          price += 5 * days;
          break;
        case 'child_seat':
          price += 10 * days;
          break;
        case 'additional_driver':
          price += 20 * days;
          break;
      }
    });
    
    return price;
  };

  // Update totals when pickup or return dates change
  React.useEffect(() => {
    const days = calculateTotalDays();
    setTotalDays(days);
    setTotalPrice(calculateTotalPrice());
  }, [formData.pickupDate, formData.returnDate, formData.additionalServices]);

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold mb-6">Book Your {car.make} {car.model}</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Step 1: Rental Dates */}
        {currentStep === 1 && (
          <div className="animate-fade-in">
            <h3 className="text-lg font-medium mb-4">Rental Dates</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                  Pickup Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    name="pickupDate"
                    value={formData.pickupDate}
                    onChange={handleInputChange}
                    min={format(new Date(), 'yyyy-MM-dd')}
                    className="input pl-10 date-picker-custom"
                    required
                  />
                  <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                  Pickup Time
                </label>
                <div className="relative">
                  <select
                    name="pickupTime"
                    value={formData.pickupTime}
                    onChange={handleInputChange}
                    className="input pl-10 select"
                    required
                  >
                    {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                  <Clock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                  Return Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    name="returnDate"
                    value={formData.returnDate}
                    onChange={handleInputChange}
                    min={formData.pickupDate}
                    className="input pl-10 date-picker-custom"
                    required
                  />
                  <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                  Return Time
                </label>
                <div className="relative">
                  <select
                    name="returnTime"
                    value={formData.returnTime}
                    onChange={handleInputChange}
                    className="input pl-10 select"
                    required
                  >
                    {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                  <Clock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                  Pickup Location
                </label>
                <div className="relative">
                  <select
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleInputChange}
                    className="input pl-10 select"
                    required
                  >
                    {['Paris Downtown', 'Paris Orly Airport', 'Paris Charles de Gaulle Airport', 'Paris Gare du Nord'].map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                  <MapPin size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                  Return Location
                </label>
                <div className="relative">
                  <select
                    name="returnLocation"
                    value={formData.returnLocation}
                    onChange={handleInputChange}
                    className="input pl-10 select"
                    required
                  >
                    {['Paris Downtown', 'Paris Orly Airport', 'Paris Charles de Gaulle Airport', 'Paris Gare du Nord'].map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                  <MapPin size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
                </div>
              </div>
            </div>
            
            <button
              type="button"
              onClick={nextStep}
              className="btn-primary w-full"
            >
              Continue to Personal Details
            </button>
          </div>
        )}
        
        {/* Step 2: Personal Details */}
        {currentStep === 2 && (
          <div className="animate-fade-in">
            <h3 className="text-lg font-medium mb-4">Personal Details</h3>
            
            <div className="grid grid-cols-1 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="input pl-10"
                    required
                  />
                  <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="input pl-10"
                    required
                  />
                  <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                  Phone Number
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+33 1 23 45 67 89"
                    className="input pl-10"
                    required
                  />
                  <Phone size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
                </div>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={prevStep}
                className="btn-outline flex-1"
              >
                Back
              </button>
              <button
                type="button"
                onClick={nextStep}
                className="btn-primary flex-1"
              >
                Continue to Extras
              </button>
            </div>
          </div>
        )}
        
        {/* Step 3: Extras & Payment */}
        {currentStep === 3 && (
          <div className="animate-fade-in">
            <h3 className="text-lg font-medium mb-4">Extras & Payment</h3>
            
            <div className="mb-6">
              <p className="text-sm font-medium text-secondary-700 mb-3">Additional Services</p>
              <div className="space-y-3">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="additionalServices"
                    value="insurance"
                    checked={formData.additionalServices.includes('insurance')}
                    onChange={handleCheckboxChange}
                    className="mt-1 w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                  />
                  <div>
                    <span className="block font-medium">Full Insurance Coverage</span>
                    <span className="text-sm text-secondary-500">$15 per day</span>
                  </div>
                </label>
                
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="additionalServices"
                    value="gps"
                    checked={formData.additionalServices.includes('gps')}
                    onChange={handleCheckboxChange}
                    className="mt-1 w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                  />
                  <div>
                    <span className="block font-medium">GPS Navigation</span>
                    <span className="text-sm text-secondary-500">$5 per day</span>
                  </div>
                </label>
                
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="additionalServices"
                    value="child_seat"
                    checked={formData.additionalServices.includes('child_seat')}
                    onChange={handleCheckboxChange}
                    className="mt-1 w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                  />
                  <div>
                    <span className="block font-medium">Child Seat</span>
                    <span className="text-sm text-secondary-500">$10 per day</span>
                  </div>
                </label>
                
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="additionalServices"
                    value="additional_driver"
                    checked={formData.additionalServices.includes('additional_driver')}
                    onChange={handleCheckboxChange}
                    className="mt-1 w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                  />
                  <div>
                    <span className="block font-medium">Additional Driver</span>
                    <span className="text-sm text-secondary-500">$20 per day</span>
                  </div>
                </label>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                Payment Method
              </label>
              <div className="relative">
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  className="input pl-10 select"
                  required
                >
                  <option value="credit_card">Credit Card</option>
                  <option value="paypal">PayPal</option>
                  <option value="bank_transfer">Bank Transfer</option>
                </select>
                <CreditCard size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-500" />
              </div>
            </div>
            
            <div className="bg-secondary-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between mb-2">
                <span>Base Rate (${car.pricePerDay}/day)</span>
                <span>${car.pricePerDay} × {totalDays} day{totalDays > 1 ? 's' : ''}</span>
              </div>
              
              {formData.additionalServices.length > 0 && (
                <>
                  {formData.additionalServices.includes('insurance') && (
                    <div className="flex justify-between mb-2">
                      <span>Full Insurance</span>
                      <span>$15 × {totalDays} day{totalDays > 1 ? 's' : ''}</span>
                    </div>
                  )}
                  
                  {formData.additionalServices.includes('gps') && (
                    <div className="flex justify-between mb-2">
                      <span>GPS Navigation</span>
                      <span>$5 × {totalDays} day{totalDays > 1 ? 's' : ''}</span>
                    </div>
                  )}
                  
                  {formData.additionalServices.includes('child_seat') && (
                    <div className="flex justify-between mb-2">
                      <span>Child Seat</span>
                      <span>$10 × {totalDays} day{totalDays > 1 ? 's' : ''}</span>
                    </div>
                  )}
                  
                  {formData.additionalServices.includes('additional_driver') && (
                    <div className="flex justify-between mb-2">
                      <span>Additional Driver</span>
                      <span>$20 × {totalDays} day{totalDays > 1 ? 's' : ''}</span>
                    </div>
                  )}
                </>
              )}
              
              <div className="border-t border-secondary-200 my-2 pt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="bg-primary-50 p-4 rounded-lg mb-6 flex items-start space-x-3">
              <Info size={20} className="text-primary-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-primary-800">
                By proceeding with the booking, you agree to our terms and conditions. A security deposit may be required upon vehicle pickup.
              </p>
            </div>
            
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={prevStep}
                className="btn-outline flex-1"
              >
                Back
              </button>
              <button
                type="submit"
                className="btn-primary flex-1"
              >
                Complete Booking
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default BookingForm;