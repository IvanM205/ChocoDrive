// AI Generated
import React from 'react';
import heroBg from "./components/images/chocolate3.png"
import darkIntense from "./components/images/dark_intense.png"
import milkCreamy from "./components/images/milk_creamy.png"
import whiteSweet from "./components/images/white_sweet.png"


function HomePage() {
  const bestSellers = [
    {
      id: 1,
      name: 'Sea Salt Caramel Bar',
      price: 45.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=400&fit=crop'
    },
    {
      id: 2,
      name: 'Raspberry Ganache Truffles',
      price: 193.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&h=400&fit=crop'
    },
    {
      id: 3,
      name: 'Spicy Chili Chocolate Box',
      price: 589.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&h=400&fit=crop'
    },
    {
      id: 4,
      name: 'Assorted Praline Box',
      price: 98.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[700px] bg-gradient-to-b from-stone-800 to-stone-900 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage: `url(${heroBg})`
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 h-full flex flex-col items-start justify-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 drop-shadow-lg">
            INDULGE YOUR CRAVINGS
          </h1>
          <p className="text-xl text-white mb-6 drop-shadow-md">
            Next-Day Delivery on All Orders
          </p>
          <button className="bg-white text-amber-900 px-8 py-3 rounded-full font-semibold hover:bg-amber-50 transition shadow-lg hover:shadow-xl transform hover:scale-105">
            SHOP NOW
          </button>
        </div>
      </div>

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-6 -mt-40 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Dark & Intense */}
          <div className="border-4 border-white relative h-64 rounded-full overflow-hidden shadow-xl group cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition duration-500"
              style={{
                backgroundImage: `url(${darkIntense})`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-white text-2xl font-bold drop-shadow-lg">DARK & INTENSE</h2>
            </div>
          </div>

          {/* Milk & Creamy */}
          <div className="border-4 border-white relative h-64 rounded-full overflow-hidden shadow-xl group cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition duration-500"
              style={{
                backgroundImage: `url(${milkCreamy})`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/70 via-amber-700/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-white text-2xl font-bold drop-shadow-lg">MILK & CREAMY</h2>
            </div>
          </div>

          {/* White & Sweet */}
          <div className="border-4 border-white relative h-64 rounded-full overflow-hidden shadow-xl group cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition duration-500"
              style={{
                backgroundImage: `url(${whiteSweet})`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-700/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-white text-2xl font-bold drop-shadow-lg">WHITE & SWEET</h2>
            </div>
          </div>
        </div>

        {/* Best Sellers Section */}
        <div className="pb-16">
          <h2 className="text-3xl font-bold text-stone-800 mb-8">BEST SELLERS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-stone-800 mb-2">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(product.rating)].map((_, i) => (
                      <span key={i} className="text-amber-500">⭐</span>
                    ))}
                  </div>
                  <p className="text-xl font-bold text-amber-900">${product.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div> 
      </div>
    </div>
  );
}

export default HomePage;