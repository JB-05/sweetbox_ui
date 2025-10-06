'use client'

import { useState } from 'react'

export default function Header() {
  const [isCakeDropdownOpen, setIsCakeDropdownOpen] = useState(false)
  const [isHampersDropdownOpen, setIsHampersDropdownOpen] = useState(false)

  return (
    <header className="bg-sweet-pink py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Navigation */}
        <div className="flex items-center space-x-8">
          <div className="relative">
            <button 
              className="flex items-center text-black font-medium hover:text-gray-600 transition-colors"
              onMouseEnter={() => setIsCakeDropdownOpen(true)}
              onMouseLeave={() => setIsCakeDropdownOpen(false)}
            >
              Cake
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isCakeDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
                <div className="py-1">
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Birthday Cakes</a>
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Wedding Cakes</a>
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Custom Cakes</a>
                </div>
              </div>
            )}
          </div>
          
          <div className="relative">
            <button 
              className="flex items-center text-black font-medium hover:text-gray-600 transition-colors"
              onMouseEnter={() => setIsHampersDropdownOpen(true)}
              onMouseLeave={() => setIsHampersDropdownOpen(false)}
            >
              Hampers & Gifts
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isHampersDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
                <div className="py-1">
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Cake Hampers</a>
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Gift Baskets</a>
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Sweet Treats</a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center Logo */}
        <div className="flex flex-col items-center">
          <div className="flex items-center mb-2">
            {/* Small line-art logo on the left */}
            <div className="flex flex-col items-center mr-6">
              <div className="w-20 h-20 mb-2">
                <img 
                  src="/assets/sweetbox.png" 
                  alt="SWEETBOX Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-sm text-black font-medium">SWEETBOX</p>
              <p className="text-sm text-black/80 text-center leading-tight">Joy wrapped and<br/>baked with love</p>
            </div>
            
            {/* Main SWEET BOX logo */}
            <div className="flex items-center">
              <h1 className="text-4xl font-bold text-black font-serif">SWEET B</h1>
              <svg className="w-8 h-8 text-black mx-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <h1 className="text-4xl font-bold text-black font-serif">X</h1>
            </div>
          </div>
          <p className="text-sm text-black font-serif italic">Joy baked and wrapped with love</p>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-6">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-64 px-4 py-2 pl-10 pr-4 text-gray-700 bg-off-white rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20"
            />
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Sign In */}
          <button className="flex items-center text-black hover:text-gray-600 transition-colors">
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-sm font-medium">Sign in</span>
          </button>

          {/* Cart */}
          <button className="flex items-center text-black hover:text-gray-600 transition-colors relative">
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
            </svg>
            <span className="text-sm font-medium">cart</span>
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">0</span>
          </button>
        </div>
      </div>
    </header>
  )
}
