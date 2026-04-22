import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const categories = [
  { id: 1, name: 'Sofas', icon: '🛋️', color: 'from-purple-500 to-pink-600', bg: 'from-purple-50 to-purple-100', image: 'https://source.unsplash.com/featured/400x300/?sofa', description: 'Luxury seating' },
  { id: 2, name: 'Chairs', icon: '🪑', color: 'from-blue-500 to-blue-600', bg: 'from-blue-50 to-blue-100', image: 'https://source.unsplash.com/featured/400x300/?armchair', description: 'Elegant seating' },
  { id: 3, name: 'Tables', icon: '🪵', color: 'from-amber-500 to-orange-600', bg: 'from-amber-50 to-amber-100', image: 'https://source.unsplash.com/featured/400x300/?dining-table', description: 'Stylish surfaces' },
  { id: 4, name: 'Beds', icon: '🛏️', color: 'from-rose-500 to-red-600', bg: 'from-rose-50 to-rose-100', image: 'https://source.unsplash.com/featured/400x300/?bedroom', description: 'Restful spaces' },
  { id: 5, name: 'Storage', icon: '📦', color: 'from-slate-500 to-slate-700', bg: 'from-slate-50 to-slate-100', image: 'https://source.unsplash.com/featured/400x300/?wardrobe', description: 'Organized living' },
  { id: 6, name: 'Outdoor', icon: '🌿', color: 'from-emerald-500 to-teal-600', bg: 'from-emerald-50 to-teal-100', image: 'https://source.unsplash.com/featured/400x300/?patio-furniture', description: 'Garden lounge' },
];

const CategorySection = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="max-w-7xl mx-auto py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="text-sm uppercase tracking-[0.4em] font-semibold text-amber-700 mb-3">Majid Awan Curated Rooms</p>
        <h2 className="text-5xl font-bold text-slate-900 mb-4">Shop by Category</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">Explore premium collections handpicked for your living room, dining space, and bedroom.</p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            variants={itemVariants}
            whileHover={{ y: -12, scale: 1.02 }}
            onClick={() => navigate(`/products?category=${cat.name}`)}
            className="group cursor-pointer"
          >
            <div className="relative h-72 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              {/* Background Image */}
              <motion.img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
              />
              
              {/* Overlay Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-8">
                {/* Icon */}
                <motion.div 
                  className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  {cat.icon}
                </motion.div>
                
                {/* Text and Button */}
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-bold text-white/80 mb-2 uppercase tracking-widest">{cat.description}</p>
                    <h3 className="text-3xl font-bold text-white">{cat.name}</h3>
                  </div>
                  
                  <motion.div
                    className="inline-flex items-center gap-2 text-white font-bold text-sm"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </div>
              
              {/* Hover Badge */}
              <motion.div
                className={`absolute top-4 right-4 bg-gradient-to-r ${cat.color} text-white px-4 py-2 rounded-full font-bold text-xs shadow-lg`}
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                Explore
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default CategorySection;