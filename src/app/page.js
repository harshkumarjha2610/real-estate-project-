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
      type: "Villa",
      auction: false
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
      type: "Apartment",
      auction: true,
      auctionEnd: "2 days left"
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
      type: "Commercial",
      auction: true,
      auctionEnd: "5 hours left"
    }
  ];

  const services = [
    {
      title: "Become a Broker",
      description: "Create wealth by becoming your area's trusted real estate broker today",
      icon: "💼",
      highlight: true
    },
    {
      title: "Daily Auctions",
      description: "Engage in nearby property auctions daily and discover amazing deals",
      icon: "🔨",
      highlight: true
    },
    {
      title: "Area Expertise",
      description: "Have a renowned idea of your area and help others find perfect properties",
      icon: "🗺️",
      highlight: true
    },
    {
      title: "Buy • Sell • Rent • Auction",
      description: "Complete real estate solutions - all for just ₹100 fees",
      icon: "🏠",
      highlight: false
    }
  ];

  // Dynamic hero content
  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&h=1080&fit=crop",
      title: "Create Wealth Today",
      subtitle: "Be Your Area's Broker",
      description: "Join thousands of successful brokers earning crores through real estate. Start your journey with just ₹100!"
    },
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop",
      title: "Daily Property",
      subtitle: "Auctions",
      description: "Engage in nearby property auctions daily and discover incredible investment opportunities."
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop",
      title: "Win Lands Worth",
      subtitle: "Crores Every Sunday",
      description: "Register now for our lucky draw and stand a chance to win properties worth crores and even more!"
    },
    {
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&h=1080&fit=crop",
      title: "Everything for",
      subtitle: "₹100 Only",
      description: "Buy • Sell • Rent • Auction - Complete real estate services at an unbeatable price."
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleRegisterNow = () => {
    window.open('https://forms.google.com/your-registration-form', '_blank');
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
            <div className="absolute inset-0 bg-black/60" />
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
                  <button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                    💰 Start Earning Today
                  </button>
                  <button className="border-2 border-white hover:bg-white hover:text-blue-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
                    🔨 View Auctions
                  </button>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-green-600/30 via-yellow-600/30 to-red-600/30 backdrop-blur-sm rounded-2xl p-8 border border-white/30 shadow-2xl">
                  <div className="text-center">
                    <div className="text-6xl mb-4 animate-bounce">🏆</div>
                    <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
                      MEGA LUCKY DRAW!
                    </h3>
                    <div className="bg-red-600 text-white px-4 py-2 rounded-full mb-4 font-bold">
                      EVERY SUNDAY
                    </div>
                    <p className="text-lg mb-6 text-gray-200">
                      Win Lands Worth <span className="text-3xl font-bold text-yellow-400">CRORES</span> and Even More!
                    </p>
                    
                    <div className="bg-white/10 rounded-lg p-6 mb-6 border-2 border-dashed border-yellow-400/50">
                      <div className="text-4xl mb-2">💎</div>
                      <h4 className="text-lg font-semibold text-yellow-400 mb-2">Amazing Prizes:</h4>
                      <ul className="text-sm text-gray-300 space-y-1 text-left">
                        <li>• Premium Land Properties</li>
                        <li>• Cash Prizes Worth Crores</li>
                        <li>• Luxury Villas & Apartments</li>
                        <li>• Commercial Spaces</li>
                        <li>• And Much More!</li>
                      </ul>
                    </div>

                    <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-4 mb-6">
                      <div className="text-2xl font-bold">Only ₹100</div>
                      <div className="text-sm">For Everything!</div>
                    </div>

                    <button 
                      onClick={handleRegisterNow}
                      className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl border-2 border-white/20"
                    >
                      <span className="flex items-center justify-center">
                        <span className="mr-2">🎯</span>
                        REGISTER NOW & WIN BIG
                        <span className="ml-2">💰</span>
                      </span>
                    </button>
                    
                    <p className="text-xs text-gray-400 mt-3 animate-pulse">
                      ⏰ Next draw this Sunday! Don't miss out!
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

      {/* Price Banner */}
      <section className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 py-8 px-8">
        <div className="max-w-7xl mx-auto text-center text-white">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="text-4xl font-bold animate-bounce">
              ₹100 ONLY
            </div>
            <div className="text-xl">
              <span className="font-semibold">Buy • Sell • Rent • Auction</span>
              <div className="text-sm opacity-80">Everything at one price!</div>
            </div>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-100 py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-blue-900 mb-2">2000+</div>
              <div className="text-gray-600">Active Brokers</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-green-600 mb-2">Daily</div>
              <div className="text-gray-600">Property Auctions</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-red-600 mb-2">₹10Cr+</div>
              <div className="text-gray-600">Weekly Prizes</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-purple-600 mb-2">100+</div>
              <div className="text-gray-600">Sunday Winners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Auctions & Featured Properties */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Live Auctions & Featured Properties</h2>
            <p className="text-xl text-gray-600">Bid now or buy directly - your choice!</p>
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
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      property.auction 
                        ? 'bg-red-600 text-white animate-pulse' 
                        : 'bg-blue-600 text-white'
                    }`}>
                      {property.auction ? '🔨 LIVE AUCTION' : property.type}
                    </span>
                  </div>
                  {property.auction && (
                    <div className="absolute top-4 right-4 bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold">
                      ⏰ {property.auctionEnd}
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    {!property.auction && (
                      <button className="bg-white/80 p-2 rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110">
                        ❤️
                      </button>
                    )}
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
                    {property.auction ? (
                      <>
                        <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition-all duration-300 transform hover:scale-105 font-bold">
                          🔨 Place Bid
                        </button>
                        <button className="flex-1 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white py-2 rounded-lg transition-all duration-300 transform hover:scale-105">
                          Watch Live
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-all duration-300 transform hover:scale-105">
                          View Details
                        </button>
                        <button className="flex-1 border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-2 rounded-lg transition-all duration-300 transform hover:scale-105">
                          Contact Agent
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 flex gap-4 justify-center">
            <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              🔨 View All Auctions
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              🏠 View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
            <p className="text-xl text-gray-600">Everything you need to succeed in real estate</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className={`p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 text-center transform hover:-translate-y-2 ${
                service.highlight 
                  ? 'bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200' 
                  : 'bg-white'
              }`}>
                <div className="text-4xl mb-4 transform hover:scale-110 transition-transform duration-300">{service.icon}</div>
                <h3 className={`text-xl font-semibold mb-3 ${
                  service.highlight ? 'text-blue-900' : 'text-gray-900'
                }`}>{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <button className={`font-semibold transition-colors duration-300 ${
                  service.highlight 
                    ? 'text-blue-600 hover:text-blue-800' 
                    : 'text-blue-600 hover:text-blue-800'
                }`}>
                  {service.highlight ? 'Get Started →' : 'Learn More →'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Broker Opportunity Section */}
      <section className="bg-gradient-to-r from-purple-900 via-blue-900 to-green-900 text-white py-20 px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">
                Become a <span className="text-yellow-400">Millionaire Broker</span>
              </h2>
              <div className="space-y-4 text-xl">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">✅</span>
                  Create wealth by being your area's real estate expert
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-3">✅</span>
                  Engage in daily property auctions
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-3">✅</span>
                  Build renowned knowledge of your locality
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-3">✅</span>
                  Earn crores through commissions and deals
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">💰</div>
                <h3 className="text-3xl font-bold mb-6 text-yellow-400">Start Today!</h3>
                <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-4 mb-6">
                  <div className="text-3xl font-bold">₹100</div>
                  <div className="text-sm">Registration Fee Only</div>
                </div>
                <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                  💼 Become a Broker Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sunday Winners Section */}
      <section className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-16 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">🏆 SUNDAY WINNERS ANNOUNCEMENT</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-4xl mb-3">🥇</div>
              <h3 className="text-2xl font-bold mb-2">FIRST PRIZE</h3>
              <div className="text-3xl font-bold text-yellow-300">₹5 CRORES</div>
              <div className="text-sm mt-2">+ Premium Land Property</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-4xl mb-3">🥈</div>
              <h3 className="text-2xl font-bold mb-2">SECOND PRIZE</h3>
              <div className="text-3xl font-bold text-yellow-300">₹2 CRORES</div>
              <div className="text-sm mt-2">+ Luxury Villa</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-4xl mb-3">🥉</div>
              <h3 className="text-2xl font-bold mb-2">THIRD PRIZE</h3>
              <div className="text-3xl font-bold text-yellow-300">₹1 CRORE</div>
              <div className="text-sm mt-2">+ Modern Apartment</div>
            </div>
          </div>
          <div className="text-xl mb-6 animate-pulse">
            ⏰ Next Draw: This Sunday at 8 PM
          </div>
          <button 
            onClick={handleRegisterNow}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-12 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 text-xl"
          >
            🎯 REGISTER FOR NEXT DRAW
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">B</span>
                </div>
                <span className="text-xl font-bold">Bidestate</span>
              </div>
              <p className="text-gray-400 mb-4">
                Your gateway to real estate success. Win big, earn more, and create wealth with us!
              </p>
              <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-3 mb-4">
                <div className="text-lg font-bold">₹100 for Everything!</div>
                <div className="text-sm opacity-80">Buy • Sell • Rent • Auction</div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-300">🔨 Live Auctions</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">💼 Become Broker</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">🏆 Lucky Draw</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">🏠 Properties</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">📞 Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Property Buying</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Property Selling</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Property Rental</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Property Auction</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Broker Training</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center hover:text-white transition-colors duration-300">
                  📍 <span className="ml-2">123 Business District, Gurgaon, Haryana</span>
                </li>
                <li className="flex items-center hover:text-white transition-colors duration-300">
                  📧 <span className="ml-2">info@bidestate.com</span>
                </li>
                <li className="flex items-center hover:text-white transition-colors duration-300">
                  📞 <span className="ml-2">+91 98765 43210</span>
                </li>
                <li className="flex items-center hover:text-white transition-colors duration-300">
                  🌐 <span className="ml-2">www.bidestate.com</span>
                </li>
              </ul>
            </div>
          </div>
          
         
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Bidestate. All rights reserved. | Designed with ❤️ in India</p>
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
