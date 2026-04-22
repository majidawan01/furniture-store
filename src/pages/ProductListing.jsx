import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { products, categories, materials, colors } from '../data/products';
import { Filter, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const ProductListing = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMaterial, setSelectedMaterial] = useState([]);
  const [selectedColor, setSelectedColor] = useState([]);
  const [sortBy, setSortBy] = useState('featured');

  const mapQueryToCategory = (query) => {
    const normalized = (query || '').trim().toLowerCase();
    switch (normalized) {
      case 'living room':
        return 'Chair';
      case 'dining':
        return 'Table';
      case 'bedroom':
        return 'Bed';
      case 'decor':
        return 'Decor';
      case 'sale':
        return 'Sale';
      default:
        return categories.find((cat) => cat.name.toLowerCase() === normalized)?.name || 'All';
    }
  };

  const categoryQuery = new URLSearchParams(location.search).get('category') || 'All';

  useEffect(() => {
    setSelectedCategory(mapQueryToCategory(categoryQuery));
  }, [categoryQuery]);

  const filteredProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesCategory = selectedCategory === 'All'
        || (selectedCategory === 'Sale' && product.price < product.originalPrice)
        || (selectedCategory !== 'Sale' && product.category === selectedCategory);
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesMaterial = selectedMaterial.length === 0 || selectedMaterial.includes(product.material);
      const matchesColor = selectedColor.length === 0 || selectedColor.includes(product.color);

      return matchesCategory && matchesPrice && matchesMaterial && matchesColor;
    });

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.reverse();
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [priceRange, selectedCategory, selectedMaterial, selectedColor, sortBy]);

  const toggleFilter = (value, selected, setSelected) => {
    if (selected.includes(value)) {
      setSelected(selected.filter(item => item !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-slate-900">
            {categoryQuery === 'All' ? 'Shop Furniture' : categoryQuery === 'Sale' ? 'Sale Collection' : `${categoryQuery} Collection`}
          </h1>
          <p className="text-gray-600 mt-2">Discover our complete collection of premium furniture</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar Filters - Desktop */}
          <motion.div
            className="hidden lg:block w-64 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-20">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </h3>

              {/* Category Filter */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-bold text-gray-800 mb-3">Category</h4>
                <div className="space-y-2">
                  {['All', ...categories.map(c => c.name)].map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-gray-700">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-bold text-gray-800 mb-3">Price Range</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Min: Rs. {priceRange[0]}</label>
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Max: Rs. {priceRange[1]}</label>
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Material Filter */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-bold text-gray-800 mb-3">Material</h4>
                <div className="space-y-2">
                  {materials.map(material => (
                    <label key={material} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedMaterial.includes(material)}
                        onChange={() => toggleFilter(material, selectedMaterial, setSelectedMaterial)}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-gray-700">{material}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h4 className="font-bold text-gray-800 mb-3">Color</h4>
                <div className="space-y-2">
                  {colors.map(color => (
                    <label key={color} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedColor.includes(color)}
                        onChange={() => toggleFilter(color, selectedColor, setSelectedColor)}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-gray-700">{color}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset Filters */}
              {(selectedCategory !== 'All' || selectedMaterial.length > 0 || selectedColor.length > 0 || priceRange[0] > 0 || priceRange[1] < 100000) && (
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedMaterial([]);
                    setSelectedColor([]);
                    setPriceRange([0, 100000]);
                  }}
                  className="w-full mt-6 border-2 border-gray-200 py-2 rounded-lg text-gray-700 hover:border-amber-700 hover:text-amber-700 transition font-bold"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Bar */}
            <motion.div
              className="flex justify-between items-center mb-8"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div>
                <p className="text-gray-600">
                  Showing <span className="font-bold text-gray-800">{filteredProducts.length}</span> products
                </p>
              </div>

              <div className="flex gap-4">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-700 hover:border-amber-700"
                >
                  <Filter className="w-5 h-5" />
                  Filters
                </button>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-700 focus:outline-none focus:border-amber-700 cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </motion.div>

            {/* Mobile Filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="lg:hidden bg-white rounded-xl p-6 mb-8 shadow-lg"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Filters</h3>
                    <button onClick={() => setShowFilters(false)}>
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  {/* Similar filter UI as desktop */}
                  <div className="text-sm text-gray-600">
                    Category: {selectedCategory} | Price: Rs. {priceRange[0]} - Rs. {priceRange[1]}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                layout
              >
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="cursor-pointer"
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-2xl font-bold text-gray-800 mb-4">No products found</p>
                <p className="text-gray-600 mb-6">Try adjusting your filters</p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedMaterial([]);
                    setSelectedColor([]);
                    setPriceRange([0, 100000]);
                  }}
                  className="bg-amber-700 text-white px-6 py-2 rounded-lg hover:bg-amber-800 transition font-bold"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
