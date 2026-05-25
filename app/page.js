'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 text-6xl opacity-10 animate-bounce">🥕</div>
      <div className="absolute top-40 right-20 text-5xl opacity-10 animate-pulse">🍅</div>
      <div className="absolute bottom-20 left-20 text-7xl opacity-10 animate-bounce">🥬</div>
      <div className="absolute bottom-40 right-10 text-6xl opacity-10 animate-pulse">🌶️</div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="bg-gradient-to-r from-orange-400 to-red-500 p-4 sm:p-6 rounded-full shadow-2xl animate-pulse">
              <span className="text-5xl sm:text-6xl lg:text-7xl">🏠</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent mb-4 sm:mb-6">
            HomeEase Kitchen
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-700 mb-4 sm:mb-6 font-semibold">
            🍳 Your Smart Kitchen Companion 🥘
          </p>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Manage your kitchen inventory, discover delicious recipes, 
            and never forget what to buy with our smart shopping list!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto mb-12">
          {/* Recipes Card */}
          <Link href="/recipes">
            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-3xl shadow-2xl p-6 sm:p-8 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 cursor-pointer border-4 border-orange-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 text-9xl opacity-5 group-hover:opacity-10 transition-opacity">🍳</div>
              <div className="text-5xl sm:text-6xl mb-4 animate-bounce">📖</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-orange-800 mb-3">Recipes</h2>
              <p className="text-gray-700 mb-4 text-sm sm:text-base">
                Browse delicious recipes and see what you can make with your current inventory. 
                Get AI-powered suggestions for new dishes! 🤖✨
              </p>
              <div className="flex items-center text-orange-600 font-bold text-sm sm:text-base">
                Explore Recipes
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Inventory Card */}
          <Link href="/inventory">
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl shadow-2xl p-6 sm:p-8 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 cursor-pointer border-4 border-green-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 text-9xl opacity-5 group-hover:opacity-10 transition-opacity">🥬</div>
              <div className="text-5xl sm:text-6xl mb-4 animate-bounce">📦</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-green-800 mb-3">Inventory</h2>
              <p className="text-gray-700 mb-4 text-sm sm:text-base">
                Keep track of all your kitchen items with precise quantity controls. 
                Update stock levels easily with +/- buttons! 🎯
              </p>
              <div className="flex items-center text-green-600 font-bold text-sm sm:text-base">
                Manage Inventory
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Shopping List Card */}
          <Link href="/shopping">
            <div className="bg-gradient-to-br from-yellow-100 to-amber-100 rounded-3xl shadow-2xl p-6 sm:p-8 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 cursor-pointer border-4 border-yellow-200 relative overflow-hidden group md:col-span-2 lg:col-span-1">
              <div className="absolute top-0 right-0 text-9xl opacity-5 group-hover:opacity-10 transition-opacity">🛒</div>
              <div className="text-5xl sm:text-6xl mb-4 animate-bounce">🛒</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-amber-800 mb-3">Shopping List</h2>
              <p className="text-gray-700 mb-4 text-sm sm:text-base">
                Items below threshold automatically appear here. 
                Add special ingredients from recipes with one click! 🎉
              </p>
              <div className="flex items-center text-amber-600 font-bold text-sm sm:text-base">
                View Shopping List
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 max-w-5xl mx-auto border-4 border-orange-200">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-800 mb-6 sm:mb-8">🌟 How It Works</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-left">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-orange-100">
                <div className="text-4xl sm:text-5xl mb-3">1️⃣</div>
                <h4 className="font-bold text-lg sm:text-xl text-orange-700 mb-2">Track Inventory 📦</h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  Add items to your kitchen inventory with quantities and thresholds. Keep everything organized! 🎯
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-green-100">
                <div className="text-4xl sm:text-5xl mb-3">2️⃣</div>
                <h4 className="font-bold text-lg sm:text-xl text-green-700 mb-2">Find Recipes 🍳</h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  Discover what you can cook based on available ingredients. AI helps you decide! 🤖
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-yellow-100 sm:col-span-2 lg:col-span-1">
                <div className="text-4xl sm:text-5xl mb-3">3️⃣</div>
                <h4 className="font-bold text-lg sm:text-xl text-amber-700 mb-2">Shop Smart 🛒</h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  Low stock items automatically added to your shopping list. Never forget anything! ✨
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl p-4 sm:p-6 text-center shadow-lg hover:shadow-xl transition-shadow border-2 border-red-100">
            <div className="text-3xl sm:text-4xl mb-2">🍅</div>
            <p className="text-xs sm:text-sm font-semibold text-gray-700">Fresh Ingredients</p>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-6 text-center shadow-lg hover:shadow-xl transition-shadow border-2 border-green-100">
            <div className="text-3xl sm:text-4xl mb-2">🥕</div>
            <p className="text-xs sm:text-sm font-semibold text-gray-700">Healthy Choices</p>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-6 text-center shadow-lg hover:shadow-xl transition-shadow border-2 border-yellow-100">
            <div className="text-3xl sm:text-4xl mb-2">🌶️</div>
            <p className="text-xs sm:text-sm font-semibold text-gray-700">Spicy Flavors</p>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-6 text-center shadow-lg hover:shadow-xl transition-shadow border-2 border-purple-100">
            <div className="text-3xl sm:text-4xl mb-2">🧄</div>
            <p className="text-xs sm:text-sm font-semibold text-gray-700">Perfect Seasoning</p>
          </div>
        </div>
      </div>
    </div>
  );
}
