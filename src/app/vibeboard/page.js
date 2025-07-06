'use client'
import Image from 'next/image';
import { useState } from 'react';

const dummyNotes = [
  { color: 'bg-yellow-200', image: '/images/2.jpg', text: 'Chocolate doughnut', category: 'happy' },
  { color: 'bg-green-200', image: '/images/2.jpg', text: 'Mountain landscape', category: 'calm' },
  { color: 'bg-orange-200', image: '/images/2.jpg', text: 'Wireless earbuds', category: 'techy' },
  { color: 'bg-green-100', image: '/images/2.jpg', text: 'Sandy beach', category: 'calm' },
  { color: 'bg-yellow-100', image: '/images/2.jpg', text: 'Cup of coffee', category: 'chill' },
  { color: 'bg-pink-200', image: '/images/2.jpg', text: 'Gray tabby cat', category: 'cute' },
  { color: 'bg-orange-100', image: '/images/2.jpg', text: 'Sunflower', category: 'happy' },
  { color: 'bg-pink-100', image: '/images/2.jpg', text: 'Stack of books', category: 'focused' },
  { color: 'bg-green-300', image: '/images/2.jpg', text: 'Cheese pizza', category: 'hungry' }
];

const categories = ['all', 'happy', 'calm', 'techy', 'chill', 'cute', 'focused', 'hungry'];

export default function StickyNotesBoard() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredNotes = selectedCategory === 'all'
    ? dummyNotes
    : dummyNotes.filter(note => note.category === selectedCategory);

  return (
    <div style={{backgroundColor:'white',color:'black'}} className="min-h-screen p-10">
      <div className="bg-white/80 p-6 rounded-xl shadow-lg mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Hey user, welcome to your Vibesboard</h1>
        <p className="text-gray-700">Your Vibesboard is where you save your moods and moments. Capture your vibe, personalize your space, and express your style with every note.</p>
      </div>

      <div className="mb-6">
        <label htmlFor="category" className="text-gray-800 font-semibold mr-2">Filter by mood:</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 rounded-md border shadow-sm"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNotes.map((note, index) => (
          <div
            key={index}
            className={`relative w-full aspect-square p-3 rounded-md shadow-xl ${note.color}`}
          >
            <div className="w-full h-2/3 relative rounded overflow-hidden">
              <Image
                src={note.image}
                alt={note.text}
                layout="fill"
                objectFit="cover"
                className="rounded"
              />
            </div>
            <p className="mt-3 text-center text-sm font-semibold text-gray-700">
              {note.text}
            </p>
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-white opacity-70 rotate-45 -mb-4 -mr-4 shadow-md"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
