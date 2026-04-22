import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, Heart, Share2, Truck, ShieldCheck, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-amber-700 text-white px-6 py-2 rounded-lg hover:bg-amber-800 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({ ...product, id: `${product.id}-${Date.now()}` }, quantity);
    setQuantity(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-gray-600">
        <span className="hover:text-amber-700 cursor-pointer" onClick={() => navigate('/')}>Home</span>
        {' > '}
        <span className="hover:text-amber-700 cursor-pointer" onClick={() => navigate('/products')}>{product.category}</span>
        {' > '}
        <span className="text-amber-700">{product.name}</span>
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden aspect-square shadow-lg flex items-center justify-center">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Image Navigation */}
              <button
                onClick={() => setSelectedImage((selectedImage - 1 + product.images.length) % product.images.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full hover:bg-white transition shadow-lg hover:shadow-xl"
              >
                <ChevronLeft className="w-6 h-6 text-gray-800" />
              </button>
              <button
                onClick={() => setSelectedImage((selectedImage + 1) % product.images.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full hover:bg-white transition shadow-lg hover:shadow-xl"
              >
                <ChevronRight className="w-6 h-6 text-gray-800" />
              </button>
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  whileHover={{ scale: 1.05 }}
                  className={`min-w-24 h-24 rounded-lg overflow-hidden flex items-center justify-center transition flex-shrink-0 border-2 ${
                    selectedImage === idx
                      ? 'ring-2 ring-amber-700 border-amber-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Title & Rating */}
            <div>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide">{product.category}</p>
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">{product.name}</h1>
                </div>
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`${isWishlisted ? 'text-red-500' : 'text-gray-400'} hover:text-red-500 transition`}
                >
                  <Heart className="w-8 h-8" fill={isWishlisted ? 'currentColor' : 'none'} />
                </motion.button>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-700">{product.rating} ({product.reviews} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-amber-50 p-4 rounded-xl border-2 border-amber-100">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-amber-700">Rs. {product.price}</span>
                <span className="text-xl text-gray-400 line-through">Rs. {product.originalPrice}</span>
                <span className="ml-auto bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Product Details */}
            <div className="grid grid-cols-2 gap-4 bg-gray-100 p-4 rounded-xl">
              <div>
                <p className="text-xs text-gray-600 uppercase">Material</p>
                <p className="font-bold text-gray-800">{product.material}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase">Color</p>
                <p className="font-bold text-gray-800">{product.color}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase">Dimensions</p>
                <p className="font-bold text-gray-800 text-sm">{product.dimensions}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase">Availability</p>
                <p className={`font-bold ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </p>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <label className="font-bold text-gray-800">Quantity:</label>
                <div className="flex items-center border-2 border-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition font-bold"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center py-2 outline-none font-bold"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-100 transition font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full bg-gradient-to-r from-amber-700 to-amber-600 text-white py-4 rounded-xl font-bold text-lg hover:from-amber-800 hover:to-amber-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add to Cart
              </motion.button>

              <button className="w-full border-2 border-gray-200 py-3 rounded-xl font-bold text-gray-700 hover:border-amber-700 hover:text-amber-700 transition">
                <Share2 className="w-5 h-5 inline mr-2" />
                Share Product
              </button>
            </div>

            {/* Info Cards */}
            <div className="grid gap-3 pt-6 border-t">
              <div className="flex items-start gap-3">
                <Truck className="w-6 h-6 text-amber-700 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-bold text-gray-800">Free Delivery</p>
                  <p className="text-sm text-gray-600">On orders over Rs. 5000</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-amber-700 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-bold text-gray-800">2 Year Warranty</p>
                  <p className="text-sm text-gray-600">Comprehensive protection</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="w-6 h-6 text-amber-700 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-bold text-gray-800">Easy Returns</p>
                  <p className="text-sm text-gray-600">30 days return policy</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
