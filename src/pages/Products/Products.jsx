
// Products.jsx
import React from 'react';
import { Outlet, Link } from 'react-router-dom';

function Products() {
  const categories = [
    { id: 'all', name: 'All Products', icon: '🍫' },
    { id: 'dark', name: 'Dark & Intense', icon: '🌑' },
    { id: 'milk', name: 'Milk & Creamy', icon: '🥛' },
    { id: 'white', name: 'White & Sweet', icon: '🤍' },
    { id: 'truffles', name: 'Truffles', icon: '🎁' },
    { id: 'bars', name: 'Chocolate Bars', icon: '📊' },
    { id: 'gift-boxes', name: 'Gift Boxes', icon: '🎀' }
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900 to-amber-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-2">Our Products</h1>
          <p className="text-amber-100">Discover our premium chocolate collection</p>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="bg-white shadow-sm border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.id === 'all' ? '/products' : `/products/${cat.id}`}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-stone-100 hover:bg-amber-100 text-stone-700 hover:text-amber-900 transition whitespace-nowrap font-medium"
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area - Outlet for Catalog */}
      <Outlet />
    </div>
  );
}

export default Products;