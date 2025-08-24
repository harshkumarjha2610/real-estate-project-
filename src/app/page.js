"use client";

import { useState, useEffect } from 'react';

export default function Home() {
  const featuredProperties = [
    {
      id: 1,
      title: "Luxury Villa in Gurgaon",
      price: "₹2.5 Cr",
      location: "Sector 42, Gurgaon",
      beds: 4,
      baths: 3,
      area: "2,500 sq ft",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&h=300&fit=crop",
      type: "Villa"
    },
    {
      id: 2,
      title: "Modern Apartment in Delhi",
      price: "₹1.8 Cr",
      location: "Rajouri Garden, Delhi",
      beds: 3,
      baths: 2,
      area: "1,800 sq ft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop",
      type: "Apartment"
    },
    {
      id: 3,
      title: "Commercial Space in Noida",
      price: "₹3.2 Cr",
      location: "Sector 18, Noida",
      beds: null,
      baths: 2,
      area: "3,000 sq ft",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop",
      type: "Commercial"
    }
  ];

  const services = [
    {
      title: "Property Sales",
      description: "Find your dream home with our extensive property listings",
      icon: "🏠"
    },
    {
      title: "Property Rental",
      description: "Rent residential and commercial properties hassle-free",
      icon: "🔑"
    },
    {
      title: "Investment Advisory",
      description: "Expert advice on real estate investment opportunities",
      icon: "📈"
    },
    {
      title: "Property Management",
      description: "Complete property management solutions for owners",
      icon: "🏢"
    }
  ];

  // Dynamic hero content
  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&h=1080&fit=crop",
      title: "Find Your Dream",
      subtitle: "Property",
      description: "Discover luxury homes and premium properties in Delhi NCR's most sought-after locations."
    },
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop",
      title: "Invest in Your",
      subtitle: "Future",
      description: "Build wealth through strategic real estate investments with expert guidance and support."
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop",
      title: "Experience Luxury",
      subtitle: "Living",
      description: "Step into elegantly designed spaces that redefine comfort and sophistication."
    },
    {
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&h=1080&fit=crop",
      title: "Your Perfect",
      subtitle: "Home Awaits",
      description: "From cozy apartments to sprawling villas, find the space that feels like home."
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleGenerateQuery = () => {
    // Replace this URL with your actual Google Form URL
    window.open('https://forms.google.com/your-form-link', '_blank');
  };

  return (
    <div className="font-sans">
      {/* Hero Section with Slideshow */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Images */}
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex items-center justify-center text-white px-8">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
                  {heroSlides[currentSlide].title}
                  <span className="block text-yellow-400 animate-pulse">
                    {heroSlides[currentSlide].subtitle}
                  </span>
                </h1>
                <p className="text-xl mb-8 text-gray-200 animate-slide-up">
                  {heroSlides[currentSlide].description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                    View Properties
                  </button>
                  <button className="border-2 border-white hover:bg-white hover:text-blue-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
                    Contact Us
                  </button>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-yellow-500/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30 shadow-2xl">
                  <div className="text-center">
                    <div className="text-6xl mb-4 animate-bounce">🎉</div>
                    <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
                      Win Exciting Prizes!
                    </h3>
                    <p className="text-lg mb-6 text-gray-200">
                      Generate a query with your unique token and stand a chance to win amazing rewards!
                    </p>
                    
                    <div className="bg-white/10 rounded-lg p-6 mb-6 border-2 border-dashed border-yellow-400/50">
                      <div className="text-4xl mb-2">🎯</div>
                      <h4 className="text-lg font-semibold text-yellow-400 mb-2">How It Works:</h4>
                      <ul className="text-sm text-gray-300 space-y-1 text-left">
                        <li>• Click the button below</li>
                        <li>• Fill out the Google Form</li>
                        <li>• Get your unique token</li>
                        <li>• Win exciting prizes!</li>
                      </ul>
                    </div>

                    <div className="flex justify-center mb-6">
                      <div className="flex space-x-2">
                        <span className="text-2xl">🏆</span>
                        <span className="text-2xl">💎</span>
                        <span className="text-2xl">🎁</span>
                        <span className="text-2xl">💰</span>
                      </div>
                    </div>

                    <button 
                      onClick={handleGenerateQuery}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl border-2 border-white/20"
                    >
                      <span className="flex items-center justify-center">
                        <span className="mr-2">✨</span>
                        Generate Query & Win Prizes
                        <span className="ml-2">🚀</span>
                      </span>
                    </button>
                    
                    <p className="text-xs text-gray-400 mt-3">
                      * Terms and conditions apply
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slideshow Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-yellow-400 scale-125' : 'bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
        >
          ←
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
        >
          →
        </button>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-100 py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-blue-900 mb-2">500+</div>
              <div className="text-gray-600">Properties Sold</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-blue-900 mb-2">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-blue-900 mb-2">1000+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-blue-900 mb-2">50+</div>
              <div className="text-gray-600">Areas Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-xl text-gray-600">Discover our handpicked selection of premium properties</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative h-64">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                      {property.type}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <button className="bg-white/80 p-2 rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110">
                      ❤️
                    </button>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-gray-900">{property.title}</h3>
                    <span className="text-2xl font-bold text-blue-600">{property.price}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 flex items-center">
                    📍 {property.location}
                  </p>
                  
                  <div className="flex justify-between text-sm text-gray-500 mb-4">
                    {property.beds && <span>🛏️ {property.beds} Beds</span>}
                    <span>🚿 {property.baths} Baths</span>
                    <span>📐 {property.area}</span>
                  </div>
                  
                  <div className="flex gap-3">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-all duration-300 transform hover:scale-105">
                      View Details
                    </button>
                    <button className="flex-1 border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-2 rounded-lg transition-all duration-300 transform hover:scale-105">
                      Contact Agent
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Comprehensive real estate solutions for all your needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 text-center transform hover:-translate-y-2">
                <div className="text-4xl mb-4 transform hover:scale-110 transition-transform duration-300">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <button className="text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-300">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-900 text-white py-20 px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-800 to-purple-900" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Find Your Dream Property?</h2>
          <p className="text-xl text-gray-200 mb-8">
            Let our experienced team help you navigate the real estate market and find the perfect property that meets your needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              📞 Call: +91 98765 43210
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-blue-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              📧 Email Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">A</span>
                </div>
                <span className="text-xl font-bold">Aggarwal Real Estate</span>
              </div>
              <p className="text-gray-400 mb-4">
                Your trusted partner in real estate for over 15 years. We help you find the perfect property in Delhi NCR.
              </p>
              <div className="flex space-x-4">
                <span className="text-2xl cursor-pointer hover:text-blue-400 transition-colors duration-300">📘</span>
                <span className="text-2xl cursor-pointer hover:text-blue-400 transition-colors duration-300">📸</span>
                <span className="text-2xl cursor-pointer hover:text-blue-400 transition-colors duration-300">🐦</span>
                <span className="text-2xl cursor-pointer hover:text-blue-400 transition-colors duration-300">💼</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Properties</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Property Sales</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Property Rental</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Investment Advisory</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Property Management</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Legal Support</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center hover:text-white transition-colors duration-300">
                  📍 <span className="ml-2">123 Business District, Gurgaon, Haryana</span>
                </li>
                <li className="flex items-center hover:text-white transition-colors duration-300">
                  📞 <span className="ml-2">+91 98765 43210</span>
                </li>
                <li className="flex items-center hover:text-white transition-colors duration-300">
                  📧 <span className="ml-2">info@aggarwalrealestate.com</span>
                </li>
                <li className="flex items-center hover:text-white transition-colors duration-300">
                  🌐 <span className="ml-2">www.aggarwalrealestate.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Aggarwal Real Estate. All rights reserved. | Designed with ❤️ in India</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 1s ease-out 0.3s both;
        }
      `}</style>
    </div>
  );
}