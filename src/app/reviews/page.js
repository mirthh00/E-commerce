'use client'
import Image from 'next/image';
import { useEffect, useState } from 'react';

// Example review data
const reviews = [
  {
    name: 'Nomsa Magudu',
    city: 'Durban',
    rating: 5,
    text: 'Loved the sweater! Super warm and the fit was perfect',
    image: '',
    daysAfterDelivery: 2,
  },
  {
    name: 'Tshiamo Nkuna',
    city: 'Pretoria',
    rating: 4,
    text: 'Fast delivery and great packaging. Will definitely buy again.',
    image: '',
    daysAfterDelivery: 3,
  },
  {
    name: 'Craig Johnson',
    city: 'Johannesburg',
    rating: 5,
    text: 'Didn’t expect this quality, it is simply 10/10.',
    image: '',
    daysAfterDelivery: 1,
  },
    {
    name: 'Sipho',
    city: 'Johannesburg',
    rating: 3,
    text: 'The site was slow while ordering',
    image: '',
    daysAfterDelivery: 6,
  },

];

export default function Reviews() {
  return (
    <main style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
      <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-center">What Our Customers Say</h1>

      {/* Manual Review Collection Note */}
      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl mb-10 text-sm text-gray-700">
        <p>
          <strong>How we collect reviews:</strong> Every review you see here was collected
          personally via email <em>after</em> delivery. We ask real customers
          how their order went, and with their permission, share their words here. No bots, no automation — just real feedback shown whether good or bad nothing is hidden.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-md border">
            <div className="flex items-center mb-3">
              <div className="text-lg font-semibold">{review.name}</div>
              <div className="ml-auto text-sm text-gray-500">{review.city}</div>
            </div>

            {/* Star rating */}
            <div className="flex items-center mb-1">
              {Array.from({ length: review.rating }).map((_, i) => (
                <span key={i} className="text-yellow-400 text-lg">★</span>
              ))}
              {Array.from({ length: 5 - review.rating }).map((_, i) => (
                <span key={i} className="text-gray-300 text-lg">★</span>
              ))}
            </div>

            {/* Delay note */}
            <p className="text-xs text-gray-500 mb-2">
              Reviewed {review.daysAfterDelivery} day{review.daysAfterDelivery > 1 ? 's' : ''} after delivery
            </p>

            {/* Review text */}
            <p className="text-sm text-gray-700 mb-4">{review.text}</p>

            {/* Optional image */}
            {review.image && (
              <div className="relative w-full h-48 rounded-md overflow-hidden">
                <Image
                  src={review.image}
                  alt="Customer photo"
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
