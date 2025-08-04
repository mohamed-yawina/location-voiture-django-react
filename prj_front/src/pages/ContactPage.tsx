import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { locationsData } from '../data/locations';
import axios from 'axios';

export const ContactPage: React.FC = () => {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [comments, setComments] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us | Premier Car Rentals';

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

    animateElements();
    window.addEventListener('scroll', animateElements);
    return () => window.removeEventListener('scroll', animateElements);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // prevent page reload
    setLoading(true);
    try {
      await axios.post('http://127.0.0.1:8000/api/commentaires/ajouter/', {
        nom:nom,
        email:email,
        message:comments
      });
      setNom("");
      setEmail("");
      setComments("");
      setErrors({});
      setFormSubmitted(true);
    } catch (error: any) {
      if (error.response && error.response.data && error.response.data.errors) {
        console.log(setErrors(error.response.data.errors));
      } else {
        console.error('Erreur lors de l\'envoi du message:', error);
        alert('Échec de l\'envoi du message. Veuillez réessayer plus tard.');
      }
    } finally {
      setLoading(false);
    }
  };

  
  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-r from-secondary-900 to-secondary-800 text-white py-24"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/4473864/pexels-photo-4473864.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-secondary-900 opacity-70"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contact Us</h1>
            <p className="text-xl text-white opacity-90 mb-0">
              We're here to help with any questions about our car rental services. Get in touch with our friendly team.
            </p>
          </div>
        </div>
      </section>
      
      {/* Contact Information Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-secondary-50 p-8 rounded-lg shadow-md text-center animate-on-scroll">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-600 mb-6">
                <Phone size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Call Us</h3>
              <p className="text-secondary-700 mb-4">
                Our customer service team is available to assist you.
              </p>
              <div className="font-medium">
                <a href="tel:+33123456789" className="text-primary-600 hover:text-primary-700">
                  +33 1 23 45 67 89
                </a>
              </div>
              <p className="text-sm text-secondary-500 mt-2">
                Mon-Fri: 8:00-20:00<br />
                Sat-Sun: 9:00-18:00
              </p>
            </div>
            
            <div className="bg-secondary-50 p-8 rounded-lg shadow-md text-center animate-on-scroll">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-600 mb-6">
                <Mail size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Email Us</h3>
              <p className="text-secondary-700 mb-4">
                Send us an email and we'll get back to you promptly.
              </p>
              <div className="font-medium">
                <a href="mailto:info@premierrentals.com" className="text-primary-600 hover:text-primary-700">
                  info@premierrentals.com
                </a>
              </div>
              <p className="text-sm text-secondary-500 mt-2">
                For general inquiries<br />
                Response within 24 hours
              </p>
            </div>
            
            <div className="bg-secondary-50 p-8 rounded-lg shadow-md text-center animate-on-scroll">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-600 mb-6">
                <MessageCircle size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Live Chat</h3>
              <p className="text-secondary-700 mb-4">
                Chat with our team for immediate assistance.
              </p>
              <div className="font-medium">
                <button className="text-primary-600 hover:text-primary-700">
                  Start Live Chat
                </button>
              </div>
              <p className="text-sm text-secondary-500 mt-2">
                Available 7 days a week<br />
                8:00-20:00 CET
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-on-scroll">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Send Us a Message</h2>
              
              {formSubmitted ? (
                <div className="bg-success-50 text-success-900 p-6 rounded-lg mb-6">
                  <h3 className="font-semibold text-xl mb-2">Thank You!</h3>
                  <p>
                    Your message has been successfully sent. We'll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={nom} onChange={(e) => {
  setNom(e.target.value);
  console.log(e.target.value);
}}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={email} onChange={(e) =>setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  
                  
                 
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-1">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={comments} onChange={(e) => {
  setComments(e.target.value);
  console.log(e.target.value);
}}
                      placeholder="Tell us more about your inquiry..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="btn-primary"
                    onClick={handleSubmit}
                  >
                    {loading ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Send size={18} className="mr-2" />
                        Send Message
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
            
            {/* Map */}
            <div className="animate-on-scroll">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Locations</h2>
              
              {/* Location Map - This would be a real map in an actual implementation */}
              <div className="bg-secondary-200 rounded-lg overflow-hidden h-64 mb-6">
                <div className="h-full w-full flex items-center justify-center bg-secondary-100">
                  <MapPin size={32} className="text-secondary-400 mr-2" />
                  <iframe src="https://maps.google.com/maps?q=Casablanca,+Morocco&t=&z=13&ie=UTF8&iwloc=&output=embed" width="100%" height="330px" frameborder="0"  allowfullscreen></iframe>
                </div>
              </div>
              
              <div className="space-y-6">
                {locationsData.map((location) => (
                  <div key={location.id} className="border-b border-secondary-200 pb-4 last:border-b-0 last:pb-0">
                    <h3 className="font-semibold text-lg mb-2">{location.name}</h3>
                    <div className="flex items-start">
                      <MapPin size={18} className="text-primary-600 flex-shrink-0 mt-1 mr-2" />
                      <div>
                        <p className="text-secondary-700">
                          {location.address}, {location.city}
                        </p>
                        <p className="text-sm text-secondary-500 mt-1">
                          {location.workingHours}
                        </p>
                        <p className="mt-1">
                          <a href={`tel:${location.phone}`} className="text-primary-600 hover:text-primary-700">
                            {location.phone}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Find quick answers to common questions about our services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md animate-on-scroll">
              <h3 className="text-xl font-semibold mb-3">What documents do I need to rent a car?</h3>
              <p className="text-secondary-700">
                You'll need a valid driver's license, a credit card in the renter's name, and a form of identification (passport or ID card). For international visitors, an International Driving Permit may be required.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md animate-on-scroll">
              <h3 className="text-xl font-semibold mb-3">What is your cancellation policy?</h3>
              <p className="text-secondary-700">
                Reservations can be canceled free of charge up to 48 hours before the scheduled pickup time. Cancellations made within 48 hours may be subject to a cancellation fee.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md animate-on-scroll">
              <h3 className="text-xl font-semibold mb-3">Is insurance included in the rental price?</h3>
              <p className="text-secondary-700">
                Basic insurance is included in all our rental rates. Additional coverage options are available for purchase, including Collision Damage Waiver (CDW) and Personal Accident Insurance (PAI).
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md animate-on-scroll">
              <h3 className="text-xl font-semibold mb-3">What is your fuel policy?</h3>
              <p className="text-secondary-700">
                We follow a "full-to-full" fuel policy. This means you'll receive the car with a full tank and should return it with a full tank. If the car isn't returned with a full tank, a refueling fee will apply.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

}
export default ContactPage;