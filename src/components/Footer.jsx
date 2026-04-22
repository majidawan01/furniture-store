import React from 'react';
import { Share2, MessageCircle, Heart, Briefcase, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-amber-700 to-amber-600 rounded-2xl p-8 mb-12 text-white"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-amber-100">Get exclusive updates on new collections and special offers.</p>
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-slate-900 px-6 py-3 rounded-lg font-bold hover:bg-slate-800 transition flex items-center gap-2">
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">LUXE FURNISH</h2>
            <p className="text-sm text-gray-400 mb-6">Premium furniture designed for modern living. Crafted with quality and style in every piece.</p>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-amber-700 transition"
              >
                <Share2 className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-amber-700 transition"
              >
                <MessageCircle className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-amber-700 transition"
              >
                <Heart className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-amber-700 transition"
              >
                <Briefcase className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-amber-400 transition">Home</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Shop All</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">New Collection</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Best Sellers</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">About Us</a></li>
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-bold text-white mb-6">Categories</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-amber-400 transition">Chairs</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Tables</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Sofas</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Beds</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Accessories</a></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm">+92 300 1234567</p>
                  <p className="text-sm">Mon-Fri, 9AM-6PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <p className="text-sm">support@luxefurnish.com</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <p className="text-sm">123 Main Street, Karachi<br />Pakistan</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 pt-8">
          <div className="grid md:grid-cols-3 gap-8 items-center text-sm text-gray-400">
            <div>
              <p>&copy; 2026 Luxe Furnish. All rights reserved.</p>
            </div>
            <div className="flex justify-center gap-8">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms & Conditions</a>
              <a href="#" className="hover:text-white transition">Shipping Info</a>
            </div>
            <div className="text-right">
              <p>Secure Payment. Fast Delivery. Quality Guaranteed.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
