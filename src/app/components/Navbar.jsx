"use client";

import React, { useState } from 'react';
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Heart, Trophy, Award, Users, Star, Target, Home, Building } from 'lucide-react';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const router = useRouter();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  // Navigation handler function
  const handleNavigation = (href) => {
    router.push(href);
    setIsMenuOpen(false); // Close mobile menu after navigation
    setOpenDropdown(null); // Close dropdown after navigation
  };

  const navItems = [
    { name: 'Home', href: '/' },
    { 
      name: 'About Us', 
      href: '/about',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Our Story', href: '/about/story', icon: <Star className="h-4 w-4 text-yellow-500" /> },
        { name: 'Our Team', href: '/about/team', icon: <Users className="h-4 w-4 text-blue-500" /> },
        { name: 'Our Mission', href: '/about/mission', icon: <Target className="h-4 w-4 text-red-500" /> },
        { name: 'Achievements', href: '/about/achievements', icon: <Award className="h-4 w-4 text-purple-500" /> }
      ]
    },
    { 
      name: 'Properties', 
      href: '/properties',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Residential Properties', href: '/properties/residential', icon: '🏠' },
        { name: 'Commercial Properties', href: '/properties/commercial', icon: '🏢' },
        { name: 'Luxury Villas', href: '/properties/villas', icon: '🏰' },
        { name: 'Investment Properties', href: '/properties/investment', icon: '💎' }
      ]
    },
    { 
      name: 'Services', 
      href: '/services',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Property Sales', href: '/services/sales', icon: '💼' },
        { name: 'Property Rental', href: '/services/rental', icon: '🔑' },
        { name: 'Property Management', href: '/services/management', icon: '📋' },
        { name: 'Investment Advisory', href: '/services/advisory', icon: '📈' },
        { name: 'Legal Services', href: '/services/legal', icon: '⚖️' }
      ]
    },
    { 
      name: 'Winners', 
      href: '/winners',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Customer Testimonials', href: '/winners/testimonials', icon: <Star className="h-4 w-4 text-yellow-500" /> },
        { name: 'Award Winning Projects', href: '/winners/awards', icon: <Trophy className="h-4 w-4 text-blue-500" /> },
        { name: 'Success Stories', href: '/winners/success', icon: <Award className="h-4 w-4 text-purple-500" /> }
      ]
    },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-2 px-4 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>contact.Bidestate@gmail.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-yellow-400">✨ 15+ Years of Excellence</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-xl sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center group cursor-pointer" onClick={() => handleNavigation('/')}>
                  {/* Custom Logo Container */}
                  <div className="relative w-16 h-16 bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gray-200/50">
                    {/* Logo Image */}
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden">
                      <img
                        src="https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/161aaa8f-9e13-410a-9346-087bb6a7b7cf.png"
                        alt="Bidestate Logo"
                        width={48}
                        height={48}
                        className="object-cover"
                      />
                    </div>
                    
                    {/* Subtle decorative elements */}
                    <div className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse opacity-70"></div>
                    <div className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-orange-400 rounded-full opacity-50"></div>
                    
                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div className="ml-4">
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-800 via-blue-700 to-purple-700 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                      Bidestate
                    </div>
                    <div className="text-xs text-gray-500 font-medium tracking-wide group-hover:text-gray-600 transition-colors duration-300">
                      Your Dream Property Partner
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <div className="ml-10 flex items-center space-x-1">
                {navItems.map((item, index) => (
                  <div key={index} className="relative group">
                    {item.hasDropdown ? (
                      <div className="relative">
                        <button
                          onClick={() => toggleDropdown(item.name)}
                          className="text-gray-700 hover:text-blue-600 px-4 py-3 text-sm font-semibold transition-all duration-200 flex items-center rounded-lg hover:bg-blue-50 group"
                        >
                          {item.name}
                          <ChevronDown className={`ml-1 h-4 w-4 transform transition-transform duration-200 ${openDropdown === item.name ? 'rotate-180' : ''} group-hover:text-blue-600`} />
                        </button>
                        
                        {/* Enhanced Dropdown Menu */}
                        {openDropdown === item.name && (
                          <div className="absolute left-0 mt-1 w-64 bg-white rounded-xl shadow-2xl ring-1 ring-gray-200 border-t-2 border-blue-600 animate-in slide-in-from-top-2 duration-200 z-50">
                            <div className="py-3">
                              {item.dropdownItems?.map((dropdownItem, dropIndex) => (
                                <button
                                  key={dropIndex}
                                  onClick={() => handleNavigation(dropdownItem.href)}
                                  className="w-full group flex items-center px-5 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-700 transition-all duration-200"
                                >
                                  <span className="mr-3">{dropdownItem.icon}</span>
                                  <div>
                                    <div className="font-medium group-hover:text-blue-700 text-left">{dropdownItem.name}</div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        onClick={() => handleNavigation(item.href)}
                        className="text-gray-700 hover:text-blue-600 px-4 py-3 text-sm font-semibold transition-all duration-200 rounded-lg hover:bg-blue-50 relative group"
                      >
                        {item.name}
                        <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Right Side Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <button className="text-gray-600 hover:text-blue-600 transition-colors duration-200 p-2 rounded-lg hover:bg-gray-50 relative group">
                <Heart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  2
                </span>
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  Saved Properties
                </span>
              </button>
              
              <div className="w-px h-6 bg-gray-300"></div>
              
              <button 
                onClick={() => handleNavigation('/contact')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call Now
              </button>
              
              <button 
                onClick={() => handleNavigation('/contact')}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Mail className="h-4 w-4 mr-2" />
                Get Quote
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-blue-600 focus:outline-none transition-colors duration-200 p-2 rounded-lg hover:bg-gray-50"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 shadow-xl">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item, index) => (
                <div key={index}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(item.name)}
                        className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-4 py-3 text-base font-semibold w-full text-left flex items-center justify-between rounded-lg transition-all duration-200"
                      >
                        {item.name}
                        <ChevronDown className={`h-4 w-4 transform transition-transform duration-200 ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                      </button>
                      {openDropdown === item.name && (
                        <div className="pl-4 space-y-1 bg-gray-50 rounded-lg mt-1 mx-2">
                          {item.dropdownItems?.map((dropdownItem, dropIndex) => (
                            <button
                              key={dropIndex}
                              onClick={() => handleNavigation(dropdownItem.href)}
                              className="w-full text-gray-600 hover:text-blue-600 hover:bg-white flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200"
                            >
                              <span className="mr-3">{dropdownItem.icon}</span>
                              {dropdownItem.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => handleNavigation(item.href)}
                      className="w-full text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-4 py-3 text-base font-semibold transition-all duration-200 rounded-lg text-left"
                    >
                      {item.name}
                    </button>
                  )}
                </div>
              ))}
              
              {/* Mobile Actions */}
              <div className="pt-4 pb-3 border-t border-gray-200">
                <div className="flex flex-col space-y-3 px-4">
                  <button 
                    onClick={() => handleNavigation('/contact')}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center justify-center"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </button>
                  <button 
                    onClick={() => handleNavigation('/contact')}
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center justify-center"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Get Free Quote
                  </button>
                  <button className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center justify-center hover:bg-blue-50">
                    <Heart className="h-4 w-4 mr-2" />
                    Saved Properties (2)
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav> 
    </>
  );
};

export default Navbar;
