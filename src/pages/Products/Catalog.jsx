import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// AI generated, state management, and data fetching yet to be managed
function Catalog() {
  const { category } = useParams();
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 500]);

  // Mock products data
  const allProducts = [
    {
      id: 1,
      name: 'Sea Salt Caramel Bar',
      category: 'bars',
      type: 'dark',
      price: 45.00,
      rating: 5,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=400&fit=crop',
      description: 'Rich dark chocolate with sea salt caramel',
      inStock: true
    },
    {
      id: 2,
      name: 'Raspberry Ganache Truffles',
      category: 'truffles',
      type: 'dark',
      price: 193.00,
      rating: 5,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&h=400&fit=crop',
      description: 'Handcrafted truffles with raspberry filling',
      inStock: true
    },
    {
      id: 3,
      name: 'Spicy Chili Chocolate Box',
      category: 'gift-boxes',
      type: 'dark',
      price: 589.00,
      rating: 4,
      reviews: 56,
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&h=400&fit=crop',
      description: 'Bold flavors with a spicy kick',
      inStock: true
    },
    {
      id: 4,
      name: 'Assorted Praline Box',
      category: 'gift-boxes',
      type: 'milk',
      price: 98.00,
      rating: 5,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
      description: 'Selection of praline chocolates',
      inStock: true
    },
    {
      id: 5,
      name: 'Milk Chocolate Almonds',
      category: 'bars',
      type: 'milk',
      price: 38.00,
      rating: 4,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4cbc0d23?w=400&h=400&fit=crop',
      description: 'Creamy milk chocolate with roasted almonds',
      inStock: true
    },
    {
      id: 6,
      name: 'White Chocolate Berries',
      category: 'bars',
      type: 'white',
      price: 52.00,
      rating: 5,
      reviews: 91,
      image: 'https://images.unsplash.com/photo-1586803928146-bccff1199062?w=400&h=400&fit=crop',
      description: 'Sweet white chocolate with dried berries',
      inStock: false
    },
    {
      id: 7,
      name: 'Dark Mint Truffles',
      category: 'truffles',
      type: 'dark',
      price: 175.00,
      rating: 5,
      reviews: 142,
      image: 'https://images.unsplash.com/photo-1542843137-8791a6904d14?w=400&h=400&fit=crop',
      description: 'Refreshing mint with dark chocolate',
      inStock: true
    },
    {
      id: 8,
      name: 'Luxury Gift Collection',
      category: 'gift-boxes',
      type: 'milk',
      price: 450.00,
      rating: 5,
      reviews: 78,
      image: 'https://images.unsplash.com/photo-1590317399418-54884d0f5e0d?w=400&h=400&fit=crop',
      description: 'Premium assortment in elegant packaging',
      inStock: true
    }
  ];

  // Filter products based on category
  const filteredProducts = category 
    ? allProducts.filter(p => p.type === category || p.category === category)
    : allProducts;

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch(sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'name': return a.name.localeCompare(b.name);
      default: return 0;
    }
  });

  const getCategoryTitle = () => {
    if (!category) return 'All Products';
    const titles = {
      'dark': 'Dark & Intense',
      'milk': 'Milk & Creamy',
      'white': 'White & Sweet',
      'truffles': 'Truffles',
      'bars': 'Chocolate Bars',
      'gift-boxes': 'Gift Boxes'
    };
    return titles[category] || 'Products';
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <div className="w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
            <h3 className="font-bold text-stone-800 mb-4">Filters</h3>
            
            {/* Sort By */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Price Range
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                  className="w-20 px-2 py-1 border border-stone-300 rounded text-sm"
                  placeholder="Min"
                />
                <span>-</span>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                  className="w-20 px-2 py-1 border border-stone-300 rounded text-sm"
                  placeholder="Max"
                />
              </div>
            </div>

            {/* Availability */}
            <div className="mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-amber-900 border-stone-300 rounded"
                />
                <span className="text-sm text-stone-700">In Stock Only</span>
              </label>
            </div>

            {/* Rating Filter */}
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Minimum Rating
              </label>
              {[5, 4, 3].map((rating) => (
                <label key={rating} className="flex items-center gap-2 mb-2 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    className="w-4 h-4 text-amber-900"
                  />
                  <div className="flex items-center gap-1">
                    {[...Array(rating)].map((_, i) => (
                      <span key={i} className="text-amber-500">⭐</span>
                    ))}
                    <span className="text-sm text-stone-600">& Up</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-stone-800">
              {getCategoryTitle()}
            </h2>
            <p className="text-stone-600">
              {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                  />
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-stone-800 mb-2 group-hover:text-amber-900 transition">
                    {product.name}
                  </h3>
                  <p className="text-sm text-stone-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < product.rating ? 'text-amber-500' : 'text-stone-300'}>
                        ⭐
                      </span>
                    ))}
                    <span className="text-sm text-stone-600 ml-1">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-bold text-amber-900">
                      ${product.price.toFixed(2)}
                    </p>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        console.log('Add to cart:', product.id);
                      }}
                      disabled={!product.inStock}
                      className={`px-4 py-2 rounded-lg font-semibold transition ${
                        product.inStock
                          ? 'bg-amber-900 text-white hover:bg-amber-800'
                          : 'bg-stone-300 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      {product.inStock ? 'Add to Cart' : 'Unavailable'}
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {sortedProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🍫</div>
              <h3 className="text-2xl font-bold text-stone-800 mb-2">
                No products found
              </h3>
              <p className="text-stone-600 mb-6">
                Try adjusting your filters or browse all products
              </p>
              <Link
                to="/products"
                className="inline-block bg-amber-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-800 transition"
              >
                View All Products
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Catalog;