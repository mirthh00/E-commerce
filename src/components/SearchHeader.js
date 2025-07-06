'use client'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

export default function SearchHeader({onSearch}) {
  const router = useRouter()
   const [query, setQuery] = useState('');

  const handleSearchClick = () => {
    onSearch(query);
  };
  return (
    <div className="flex justify-center mt-4 w-full">
      <div className="flex items-center justify-between w-[95%] max-w-screen">
        {/* Search input */}
        <input
          type="text"
          placeholder="e.g Outfit for a date night this winter"
          className="bg-[#f5f5f5] rounded-lg h-10 px-3 text-sm flex-1 mr-4"
           value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSearchClick(); }}
        />

        {/* Search button */}
     

          <button  onClick={handleSearchClick} className="px-4 h-10  bg-black text-white rounded-lg shadow-md hover:opacity-80 whitespace-nowrap">Search</button>
      
      </div>
    </div>
  )
}
