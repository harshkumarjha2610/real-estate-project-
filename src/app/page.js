"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  // Navigation handlers
  const handleEarnWithUs = () => {
    router.push('/EarnwithUs');
  };

  const handleReferEarn = () => {
    router.push('/refer');
  };

  const handleViewAuctions = () => {
    router.push('/auctions');
  };

  const handleViewProperties = () => {
    router.push('/properties');
  };

  const handleBecomeBroker = () => {
    router.push('/become-broker');
  };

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
  const [isLoading, setIsLoading] = useState(false);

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
    setIsLoading(true);
    setTimeout(() => {
      window.open('https://docs.google.com/forms/d/1hDsUbnhss--rnheWKIEpL9JXVB1F3vsTe7J9Z_kJOY4/edit', '_blank');
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="font-sans overflow-x-hidden">
      {/* Hero Section with Slideshow */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Images */}
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat filter brightness-90"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
          </div>
        ))}

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex items-center justify-center text-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="text-center lg:text-left space-y-6">
                <div className="space-y-4">
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                    <span className="block animate-fade-in-up">{heroSlides[currentSlide].title}</span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 animate-pulse">
                      {heroSlides[currentSlide].subtitle}
                    </span>
                  </h1>
                  <p className="text-lg sm:text-xl text-gray-200 leading-relaxed animate-fade-in-up animation-delay-200">
                    {heroSlides[currentSlide].description}
                  </p>
                </div>
                
                {/* UPDATED HERO BUTTONS SECTION WITH REFER & EARN */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-400">
                  <button 
                    onClick={handleEarnWithUs}
                    className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/25 active:scale-95"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <span className="text-2xl group-hover:animate-bounce">💰</span>
                      Earn with us
                    </span>
                  </button>
                  
                  {/* NEW REFER & EARN BUTTON */}
                  <button 
                    onClick={handleReferEarn}
                    className="group bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-400 hover:to-teal-400 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/25 active:scale-95"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <span className="text-2xl group-hover:animate-bounce">🤝</span>
                      Refer & Earn
                    </span>
                  </button>
                  
                  <button 
                    onClick={handleViewAuctions}
                    className="group border-2 border-white/80 hover:bg-white hover:text-blue-900 font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm active:scale-95"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <span className="text-xl group-hover:animate-pulse">🔨</span>
                      View Auctions
                    </span>
                  </button>
                </div>
              </div>
              
              <div className="relative animate-fade-in-up animation-delay-600">
                {/* SMALLER MEGA LUCKY DRAW SECTION */}
                <div className="bg-gradient-to-br from-green-600/20 via-yellow-600/20 to-red-600/20 backdrop-blur-lg rounded-3xl p-4 sm:p-6 border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105">
                  <div className="text-center space-y-4">
                    <div className="text-4xl sm:text-5xl animate-bounce-slow">🏆</div>
                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
                        MEGA LUCKY DRAW!
                      </h3>
                      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-1 rounded-full font-bold text-sm animate-pulse">
                        EVERY SUNDAY
                      </div>
                    </div>
                    
                    <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                      Win Lands Worth <span className="text-xl sm:text-2xl font-bold text-yellow-400 animate-pulse">CRORES</span> and More!
                    </p>
                    
                    <div className="bg-white/10 rounded-2xl p-3 sm:p-4 border-2 border-dashed border-yellow-400/50 hover:border-yellow-400/80 transition-all duration-300">
                      <div className="text-2xl sm:text-3xl mb-2">💎</div>
                      <h4 className="text-sm sm:text-base font-semibold text-yellow-400 mb-2">Amazing Prizes:</h4>
                      <ul className="text-xs text-gray-300 space-y-1 text-left">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
                          Premium Land Properties
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                          Cash Prizes Worth Crores
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                          Luxury Villas & Apartments
                        </li>
                      </ul>
                    </div>

                    <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-3 sm:p-4 transform hover:scale-105 transition-all duration-300">
                      <div className="text-xl sm:text-2xl font-bold">Only ₹100</div>
                      <div className="text-xs opacity-90">For Everything!</div>
                    </div>

                    <button 
                      onClick={handleRegisterNow}
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-3 px-4 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/25 border-2 border-white/20 active:scale-95 disabled:cursor-not-allowed text-sm"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <span className={isLoading ? "animate-spin" : ""}>
                          {isLoading ? "⏳" : "🎯"}
                        </span>
                        {isLoading ? "REGISTERING..." : "REGISTER & WIN BIG"}
                        {!isLoading && <span>💰</span>}
                      </span>
                    </button>
                    
                    <p className="text-xs text-gray-400 animate-pulse">
                      ⏰ Next draw this Sunday!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slideshow Controls */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex space-x-3 bg-black/30 backdrop-blur-sm rounded-full p-3">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-yellow-400 scale-125 shadow-lg' 
                    : 'bg-white/50 hover:bg-white/80 hover:scale-110'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 sm:left-8 top-1/2 transform -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm hover:scale-110 active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 sm:right-8 top-1/2 transform -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm hover:scale-110 active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      {/* Price Banner */}
      <section className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 py-6 sm:py-8 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto text-center text-white">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8">
            <div className="text-3xl sm:text-4xl font-bold animate-bounce-slow">
              ₹100 ONLY
            </div>
            <div className="text-center md:text-left">
              <div className="text-lg sm:text-xl font-semibold">Buy • Sell • Rent • Auction</div>
              <div className="text-sm opacity-80">Everything at one price!</div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={handleEarnWithUs}
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 sm:px-8 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
              >
                Get Started Now
              </button>
              {/* ADDED REFER & EARN BUTTON IN BANNER */}
              <button 
                onClick={handleReferEarn}
                className="bg-green-500 hover:bg-green-400 text-white font-bold px-6 sm:px-8 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
              >
                🤝 Refer & Earn
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-12 sm:py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { number: "2000+", label: "Active Brokers", color: "text-blue-600", icon: "👥" },
              { number: "Daily", label: "Property Auctions", color: "text-green-600", icon: "🔨" },
              { number: "₹10Cr+", label: "Weekly Prizes", color: "text-red-600", icon: "💰" },
              { number: "100+", label: "Sunday Winners", color: "text-purple-600", icon: "🏆" }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group">
                <div className="text-3xl mb-2 group-hover:animate-bounce">{stat.icon}</div>
                <div className={`text-3xl sm:text-4xl font-bold ${stat.color} mb-2`}>{stat.number}</div>
                <div className="text-gray-600 text-sm sm:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Auctions & Featured Properties */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Live Auctions & Featured Properties</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">Bid now or buy directly - your choice!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredProperties.map((property) => (
              <div key={property.id} className="group bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-bold ${
                      property.auction 
                        ? 'bg-red-600 text-white animate-pulse shadow-lg' 
                        : 'bg-blue-600 text-white shadow-lg'
                    }`}>
                      {property.auction ? '🔨 LIVE AUCTION' : property.type}
                    </span>
                  </div>
                  
                  {property.auction && (
                    <div className="absolute top-4 right-4 bg-yellow-500 text-black px-2 py-1 rounded-lg text-xs font-bold animate-pulse">
                      ⏰ {property.auctionEnd}
                    </div>
                  )}
                  
                  {!property.auction && (
                    <div className="absolute top-4 right-4">
                      <button className="bg-white/90 p-2 rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110 shadow-lg">
                        ❤️
                      </button>
                    </div>
                  )}
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{property.title}</h3>
                    <span className="text-xl sm:text-2xl font-bold text-blue-600">{property.price}</span>
                  </div>
                  
                  <p className="text-gray-600 flex items-center gap-2">
                    <span className="text-red-500">📍</span> {property.location}
                  </p>
                  
                  <div className="flex justify-between text-sm text-gray-500 py-2 border-t border-gray-100">
                    {property.beds && <span className="flex items-center gap-1">🛏️ {property.beds} Beds</span>}
                    <span className="flex items-center gap-1">🚿 {property.baths} Baths</span>
                    <span className="flex items-center gap-1">📐 {property.area}</span>
                  </div>
                  
                  <div className="flex gap-3 pt-2">
                    {property.auction ? (
                      <>
                        <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 font-bold text-sm shadow-lg active:scale-95">
                          🔨 Place Bid
                        </button>
                        <button className="flex-1 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 text-sm active:scale-95">
                          Watch Live
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 text-sm shadow-lg active:scale-95">
                          View Details
                        </button>
                        <button className="flex-1 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 text-sm active:scale-95">
                          Contact Agent
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleViewAuctions}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              🔨 View All Auctions
            </button>
            <button 
              onClick={handleViewProperties}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              🏠 View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-16 sm:py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Choose Us?</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">Everything you need to succeed in real estate</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div key={index} className={`group p-6 sm:p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 text-center transform hover:-translate-y-2 ${
                service.highlight 
                  ? 'bg-gradient-to-br from-blue-50 via-white to-purple-50 border-2 border-blue-200 hover:border-blue-300' 
                  : 'bg-white hover:bg-gray-50'
              }`}>
                <div className="text-4xl sm:text-5xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">{service.icon}</div>
                <h3 className={`text-lg sm:text-xl font-semibold mb-3 ${
                  service.highlight ? 'text-blue-900' : 'text-gray-900'
                }`}>{service.title}</h3>
                <p className="text-gray-600 mb-6 text-sm sm:text-base leading-relaxed">{service.description}</p>
                <button 
                  onClick={service.highlight ? handleEarnWithUs : handleViewProperties}
                  className={`font-semibold transition-all duration-300 px-4 py-2 rounded-lg ${
                    service.highlight 
                      ? 'text-blue-600 hover:text-white hover:bg-blue-600 border border-blue-600' 
                      : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'
                  }`}
                >
                  {service.highlight ? 'Get Started →' : 'Learn More →'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Broker Opportunity Section */}
      <section className="relative bg-gradient-to-r from-purple-900 via-blue-900 to-green-900 text-white py-16 sm:py-20 px-4 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-green-600/20"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-32 h-32 border border-white/10 rounded-full animate-float-slow"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.8}s`
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
                Become a <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Millionaire Broker</span>
              </h2>
              <div className="space-y-4 text-lg sm:text-xl">
                {[
                  "Create wealth by being your area's real estate expert",
                  "Engage in daily property auctions",
                  "Build renowned knowledge of your locality",
                  "Earn crores through commissions and deals"
                ].map((text, index) => (
                  <div key={index} className="flex items-center group hover:transform hover:translate-x-2 transition-all duration-300">
                    <span className="text-2xl mr-3 group-hover:animate-bounce">✅</span>
                    <span className="group-hover:text-yellow-300 transition-colors duration-300">{text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 sm:p-8 border border-white/20 hover:bg-white/15 transition-all duration-500">
              <div className="text-center space-y-6">
                <div className="text-5xl sm:text-6xl animate-bounce-slow">💰</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400">Start Today!</h3>
                <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-4 sm:p-6 transform hover:scale-105 transition-all duration-300">
                  <div className="text-2xl sm:text-3xl font-bold">₹100</div>
                  <div className="text-sm opacity-90">Registration Fee Only</div>
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={handleBecomeBroker}
                    className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-yellow-500/25 active:scale-95"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <span>💼</span>
                      Become a Broker
                    </span>
                  </button>
                  {/* ADDED REFER & EARN BUTTON IN BROKER SECTION */}
                  <button 
                    onClick={handleReferEarn}
                    className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-400 hover:to-teal-400 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/25 active:scale-95"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <span>🤝</span>
                      Refer & Earn
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SMALLER Sunday Winners Section */}
      <section className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-8 sm:py-10 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold">🏆 SUNDAY WINNERS ANNOUNCEMENT</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { place: "🥇", title: "FIRST PRIZE", amount: "₹5 CRORES", bonus: "Premium Land Property" },
              { place: "🥈", title: "SECOND PRIZE", amount: "₹2 CRORES", bonus: "Luxury Villa" },
              { place: "🥉", title: "THIRD PRIZE", amount: "₹1 CRORE", bonus: "Modern Apartment" }
            ].map((prize, index) => (
              <div key={index} className="bg-white/20 backdrop-blur-sm rounded-3xl p-4 sm:p-5 hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
                <div className="text-3xl sm:text-4xl mb-2 animate-bounce-slow">{prize.place}</div>
                <h3 className="text-lg sm:text-xl font-bold mb-1">{prize.title}</h3>
                <div className="text-xl sm:text-2xl font-bold text-yellow-300 mb-1">{prize.amount}</div>
                <div className="text-xs opacity-90">+ {prize.bonus}</div>
              </div>
            ))}
          </div>
          
          <div className="space-y-4">
            <div className="text-base sm:text-lg animate-pulse">
              ⏰ Next Draw: This Sunday at 8 PM
            </div>
            <button 
              onClick={handleRegisterNow}
              disabled={isLoading}
              className="bg-yellow-500 hover:bg-yellow-400 disabled:bg-gray-500 text-black font-bold px-6 sm:px-10 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 text-base sm:text-lg shadow-lg hover:shadow-yellow-500/25 active:scale-95 disabled:cursor-not-allowed"
            >
              {isLoading ? "🔄 REGISTERING..." : "🎯 REGISTER FOR NEXT DRAW"}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 sm:py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-6">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">B</span>
                </div>
                <span className="text-xl font-bold">Bidestate</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Your gateway to real estate success. Win big, earn more, and create wealth with us!
              </p>
              <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-4">
                <div className="text-lg font-bold">₹100 for Everything!</div>
                <div className="text-sm opacity-80">Buy • Sell • Rent • Auction</div>
              </div>
            </div>
            
            {[
              {
                title: "Quick Links",
                links: ["🔨 Live Auctions", "💼 Become Broker", "🏆 Lucky Draw", "🏠 Properties", "📞 Contact"]
              },
              {
                title: "Services",
                links: ["Property Buying", "Property Selling", "Property Rental", "Property Auction", "Broker Training"]
              },
              {
                title: "Contact Info",
                links: [
                  "📍 123 Business District, Gurgaon, Haryana",
                  "📧 info@bidestate.com",
                  "📞 +91 8920669639",
                  "🌐 www.bidestate.com"
                ]
              }
            ].map((section, index) => (
              <div key={index} className="space-y-4">
                <h3 className="text-lg font-semibold">{section.title}</h3>
                <ul className="space-y-3 text-gray-400">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Bidestate. All rights reserved. | Designed with ❤️ in India</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(120deg);
          }
          66% {
            transform: translateY(-5px) rotate(240deg);
          }
        }
        
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) scale(1.1);
            opacity: 0.6;
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
          animation-fill-mode: both;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
          animation-fill-mode: both;
        }
        
        .animation-delay-600 {
          animation-delay: 0.6s;
          animation-fill-mode: both;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        
        .hover\:shadow-3xl:hover {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </div>
  );
}
