import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image || product.images?.[0] || '');

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative aspect-[4/5] bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden mb-4 flex items-center justify-center transition-all group-hover:shadow-2xl">
        {/* Product Image */}
        <motion.img
          src={imgSrc}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          whileHover={{ scale: 1.05 }}
          onError={(e) => {
            if (imgSrc !== product.images?.[0]) {
              setImgSrc(product.images?.[0] || '');
            } else {
              e.target.src = '';
            }
          }}
        />

        {/* Discount Badge */}
        <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1.5 rounded-full font-bold text-sm shadow-lg z-10">
          {discount}% OFF
        </div>

        {/* Quick Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-300 flex items-end justify-center pb-4 gap-2 opacity-0 group-hover:opacity-100">
          <motion.button
            onClick={handleQuickAdd}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-slate-900 px-6 py-2.5 rounded-full font-bold shadow-lg hover:bg-amber-700 hover:text-white transition flex items-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Add
          </motion.button>
          <motion.button
            onClick={handleWishlist}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`p-2.5 rounded-full shadow-lg transition ${
              isWishlisted
                ? 'bg-red-500 text-white'
                : 'bg-white text-gray-400 hover:text-red-500'
            }`}
          >
            <Heart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
          </motion.button>
        </div>
      </div>

      {/* Product Info */}
      <motion.div className="text-left">
        <p className="text-amber-700 text-xs uppercase tracking-widest font-bold mb-2">{product.category}</p>
        <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-amber-700 transition">
          {product.name}
        </h3>

        {/* Price Section */}
        <div className="flex items-baseline gap-3 mb-3">
          <p className="text-amber-700 font-black text-2xl">Rs. {product.price.toLocaleString()}</p>
          <p className="text-gray-400 text-sm line-through font-medium">Rs. {product.originalPrice.toLocaleString()}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-lg">
                {i < Math.floor(product.rating) ? '★' : '☆'}
              </span>
            ))}
          </div>
          <span className="text-sm text-gray-600 font-medium ml-1">({product.reviews} reviews)</span>
        </div>

        {/* Stock Status */}
        <div className="pt-3 border-t border-gray-200">
          {product.inStock ? (
            <p className="text-xs font-bold text-green-600">✓ In Stock</p>
          ) : (
            <p className="text-xs font-bold text-red-600">Out of Stock</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProductCard;