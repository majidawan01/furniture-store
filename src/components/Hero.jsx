import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import {Majid} from '../data/image.js';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-b from-white via-amber-50 to-white py-20 lg:py-32 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-amber-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-6 lg:grid-cols-[120px_minmax(0,1fr)] mb-10 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-[32px] p-5 shadow-2xl max-w-3xl"
          >
            <div className="w-full lg:w-auto flex items-center justify-center">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-amber-500 shadow-2xl">
                <img
                  src={Majid}
                  alt="Majid Awan"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <p className="text-amber-700 text-xs font-bold uppercase tracking-[0.25em]">Majid Awan</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">Creative Founder</h2>
              <p className="text-sm lg:text-base text-slate-600 max-w-xl leading-7">
                A refined furniture ecommerce project built to showcase premium design, seamless shopping, and a luxurious brand experience. This portfolio-ready front-end blends polished UI, modern layout, and strong visual storytelling.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-6 py-2 mb-8 bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200 rounded-full shadow-md"
          >
            <span className="text-amber-900 text-sm font-bold tracking-wide uppercase flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-amber-600 rounded-full animate-pulse"></span>
              Curated by Majid Awan for premium interiors
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-serif font-bold text-slate-900 leading-[1.1] mb-8"
          >
            Majid Awan<br />
            <span className="bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent">Redefines Luxury Living</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg lg:text-xl mb-10 max-w-lg leading-relaxed font-medium"
          >
            Premium furniture designs that balance modern aesthetics with ultimate comfort. Discover handcrafted pieces for the home of your dreams.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-amber-700 to-orange-600 text-white px-10 py-4 rounded-xl font-bold shadow-2xl shadow-amber-300/50 hover:shadow-2xl hover:shadow-amber-400/70 transition-all flex items-center gap-2"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-slate-900 border-2 border-slate-200 px-10 py-4 rounded-xl font-bold hover:border-amber-700 hover:bg-amber-50 transition-all"
            >
              Watch Preview
            </motion.button>
          </motion.div>
          
          {/* Trust Badges */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 pt-8 border-t-2 border-slate-100 flex flex-wrap gap-8"
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <div>
                <p className="text-sm font-bold text-slate-900">Certified Quality</p>
                <p className="text-xs text-slate-500">Premium Materials</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <div>
                <p className="text-sm font-bold text-slate-900">Free Delivery</p>
                <p className="text-xs text-slate-500">Across Pakistan</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Content - Premium Image */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <motion.div 
            animate={{ y: [0, 18, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="relative w-full aspect-square three-d-perspective"
          >
            <div className="three-d-card relative w-full h-full bg-gradient-to-br from-slate-100 to-gray-200 rounded-[40px] flex items-center justify-center overflow-hidden shadow-[0_40px_120px_rgba(15,23,42,0.15)] border-8 border-white">
              <motion.img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&h=840&fit=crop"
                alt="Premium Sofa"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.03, rotateY: 2, rotateX: 1 }}
              />

              {/* Floating Feature Cards */}
              <motion.div 
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md p-5 rounded-3xl shadow-xl max-w-xs border border-white/80"
              >
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-xl shadow-lg">⭐</div>
                  <div>
                    <p className="font-bold text-slate-900 text-lg">4.9/5.0</p>
                    <p className="text-xs text-slate-500 font-medium">Loved by premium customers</p>
                  </div>
                </div>
              </motion.div>

              {/* Top Right Badge */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="absolute top-6 right-6 bg-gradient-to-r from-amber-600 to-orange-500 text-white px-5 py-2 rounded-full font-bold text-sm shadow-2xl"
              >
                Signature Collection
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;