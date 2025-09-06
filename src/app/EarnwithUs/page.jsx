"use client";
import React, { use } from 'react';
import { useRouter } from 'next/navigation';

export default function EarnWithUs() {
  const router = useRouter();

  return (
    <div className="flex-1 bg-gray-50 overflow-y-auto">
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          💰 Invest with Us
        </h1>
        
        <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-xl font-semibold mb-4">Property Investment Program</h2>
          <p className="text-gray-600 mb-4">
            Invest your money with us, just like a mutual fund, and our top experts will strategically invest it in high-potential properties to deliver the best quarterly returns.
          </p>
          
          <button className="bg-green-500 px-6 py-3 rounded-lg text-white font-bold">
            Start Investing
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-xl font-semibold mb-4">Why Invest with Us?</h2>
          <p className="text-gray-600 mb-4">
            Our experienced team carefully selects properties with strong growth potential, ensuring your investments yield optimal returns. Enjoy the benefits of real estate investment without the hassle of managing properties yourself.
          </p>
          
          <button className="bg-blue-500 px-6 py-3 rounded-lg text-white font-bold">
            Learn More
          </button>
        </div>

        <button 
          onClick={() => router.back()}
          className="bg-gray-500 px-6 py-3 rounded-lg mt-4 text-white font-bold"
        >
          ← Go Back
        </button>
      </div>
    </div>
  );
}