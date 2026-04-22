import React from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ProductList = () => {
  const navigate = useNavigate();
  const featuredProducts = products.filter(p => p.featured).slice(0, 8);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section className="max-w-7xl mx-auto py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-16"
      >
        <div>
          <h2 className="text-5xl font-bold text-slate-900 mb-3">Featured Collection</h2>
          <p className="text-gray-600 text-lg">Handpicked premium pieces for modern living</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/products')}
          className="hidden md:flex items-center gap-2 bg-gradient-to-r from-amber-700 to-orange-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all"
        >
          View All
          <ArrowRight className="w-6 h-6" />
        </motion.button>
      </motion.div>
      
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {featuredProducts.map(product => (
          <motion.div key={product.id} variants={itemVariants}>
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>

      {/* View All Button - Mobile */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/products')}
        className="md:hidden w-full mt-12 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-700 to-orange-600 text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all"
      >
        View All Products
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </section>
  );
};

export default ProductList;