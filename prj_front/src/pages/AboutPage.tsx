import React, { useEffect } from 'react';
import { Car, Award, ThumbsUp, Users, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  useEffect(() => {
    // Set document title
    document.title = 'About Us | Premier Car Rentals';
    
    // For animation on scroll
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

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-r from-secondary-900 to-secondary-800 text-white py-24"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1149137/pexels-photo-1149137.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-secondary-900 opacity-70"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About Premier Rentals</h1>
            <p className="text-xl text-white opacity-90 mb-0">
              We're dedicated to providing exceptional car rental experiences with a focus on quality, reliability, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>
      
      {/* Our Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-secondary-700 mb-6">
                Founded in 2010, Premier Rentals began with a simple idea: to create a car rental experience that people would actually enjoy. We started with just five vehicles in a small office in Paris and have since grown to become one of France's most trusted rental companies.
              </p>
              <p className="text-lg text-secondary-700 mb-6">
                Our mission has always been to combine high-quality vehicles with exceptional service at reasonable prices. We believe in transparency, reliability, and going the extra mile for our customers.
              </p>
              <p className="text-lg text-secondary-700">
                Today, we offer a diverse fleet of over 200 vehicles across multiple locations, but our core values remain the same: to make your journey as enjoyable as possible, from booking to return.
              </p>
            </div>
            
            <div className="relative animate-on-scroll">
              <div className="rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Premier Rentals founding story" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary-600 text-white p-6 rounded-lg shadow-lg max-w-xs">
                <div className="text-3xl font-bold mb-2">15+</div>
                <div className="text-sm uppercase tracking-wider opacity-90">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Values Section */}
      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md animate-on-scroll">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-100 text-primary-600 mb-6">
                <ThumbsUp size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Quality First</h3>
              <p className="text-secondary-700">
                We maintain a modern fleet of meticulously serviced vehicles. Quality is never compromised, ensuring you enjoy a smooth and reliable driving experience.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md animate-on-scroll">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent-100 text-accent-600 mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Customer Focus</h3>
              <p className="text-secondary-700">
                Your satisfaction is our priority. We listen to your needs, provide personalized service, and go above and beyond to exceed your expectations.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md animate-on-scroll">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-success-50 text-success-500 mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Integrity</h3>
              <p className="text-secondary-700">
                We believe in transparency and honesty in all our dealings. No hidden fees, no surprises – just straightforward and fair service you can trust.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Team Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Leadership Team</h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              The experienced professionals driving our success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center animate-on-scroll">
              <div className="mb-4 rounded-lg overflow-hidden shadow-md">
                <img 
                  src="https://images.pexels.com/photos/5792641/pexels-photo-5792641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Jean Martin" 
                  className="w-full aspect-square object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">Jean Martin</h3>
              <p className="text-primary-600 mb-3">CEO & Founder</p>
              <p className="text-secondary-600">
                With over 20 years in the automotive industry, Jean's vision and leadership have been instrumental in our growth.
              </p>
            </div>
            
            <div className="text-center animate-on-scroll">
              <div className="mb-4 rounded-lg overflow-hidden shadow-md">
                <img 
                  src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Sophie Dubois" 
                  className="w-full aspect-square object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">Sophie Dubois</h3>
              <p className="text-primary-600 mb-3">Chief Operations Officer</p>
              <p className="text-secondary-600">
                Sophie ensures our day-to-day operations run smoothly, focusing on efficiency and customer satisfaction.
              </p>
            </div>
            
            <div className="text-center animate-on-scroll">
              <div className="mb-4 rounded-lg overflow-hidden shadow-md">
                <img 
                  src="https://images.pexels.com/photos/8191302/pexels-photo-8191302.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Pierre Laurent" 
                  className="w-full aspect-square object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">Pierre Laurent</h3>
              <p className="text-primary-600 mb-3">Fleet Manager</p>
              <p className="text-secondary-600">
                Pierre's expertise ensures our fleet is always in top condition and incorporates the latest automotive innovations.
              </p>
            </div>
            
            <div className="text-center animate-on-scroll">
              <div className="mb-4 rounded-lg overflow-hidden shadow-md">
                <img 
                  src="https://images.pexels.com/photos/5792627/pexels-photo-5792627.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Marie Lefevre" 
                  className="w-full aspect-square object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">Marie Lefevre</h3>
              <p className="text-primary-600 mb-3">Customer Experience Director</p>
              <p className="text-secondary-600">
                Marie leads our customer service team, ensuring every client receives personalized and exceptional care.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Locations Section */}
      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Locations</h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Conveniently located to serve you better
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-on-scroll">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start space-x-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Paris Downtown</h3>
                  <p className="text-secondary-700 mb-4">
                    123 Rue de Rivoli<br />
                    Paris, 75001<br />
                    Phone: +33 1 23 45 67 89
                  </p>
                  <p className="mb-4">
                    <strong>Working Hours:</strong><br />
                    Monday-Friday: 8:00-20:00<br />
                    Saturday-Sunday: 9:00-18:00
                  </p>
                  <Link to="/contact" className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center">
                    <span>Get Directions</span>
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start space-x-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Paris Orly Airport</h3>
                  <p className="text-secondary-700 mb-4">
                    Orly Airport, Terminal 1<br />
                    Paris, 94390<br />
                    Phone: +33 1 98 76 54 32
                  </p>
                  <p className="mb-4">
                    <strong>Working Hours:</strong><br />
                    Monday-Sunday: 6:00-22:00
                  </p>
                  <Link to="/contact" className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center">
                    <span>Get Directions</span>
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start space-x-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Paris Charles de Gaulle Airport</h3>
                  <p className="text-secondary-700 mb-4">
                    Charles de Gaulle Airport, Terminal 2E<br />
                    Paris, 95700<br />
                    Phone: +33 1 45 67 89 01
                  </p>
                  <p className="mb-4">
                    <strong>Working Hours:</strong><br />
                    Monday-Sunday: 6:00-22:00
                  </p>
                  <Link to="/contact" className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center">
                    <span>Get Directions</span>
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start space-x-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Paris Gare du Nord</h3>
                  <p className="text-secondary-700 mb-4">
                    18 Rue de Dunkerque<br />
                    Paris, 75010<br />
                    Phone: +33 1 23 45 67 89
                  </p>
                  <p className="mb-4">
                    <strong>Working Hours:</strong><br />
                    Monday-Sunday: 7:00-21:00
                  </p>
                  <Link to="/contact" className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center">
                    <span>Get Directions</span>
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-700 text-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="mb-8 lg:mb-0 lg:mr-12 max-w-2xl animate-on-scroll">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Ready to Experience the Premier Difference?</h2>
              <p className="text-xl text-primary-100 mb-0">
                Discover why thousands of customers choose us for their car rental needs. Our dedicated team is waiting to assist you.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 animate-on-scroll">
              <Link to="/cars" className="btn-accent py-3 px-8 text-lg">
                Browse Our Fleet
              </Link>
              <Link to="/contact" className="btn bg-white text-primary-700 hover:bg-primary-50 focus:ring-primary-300 py-3 px-8 text-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;