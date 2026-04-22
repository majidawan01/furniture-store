import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, ShoppingCart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getTotalItems, cart, getTotalPrice, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('user');
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  const cartItems = getTotalItems();

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-slate-900 text-white w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shadow-lg">
              MA
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">Majid Awan</p>
              <p className="text-xs text-slate-500 uppercase tracking-[0.3em]">Furniture Studio</p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center gap-6 font-medium text-sm text-slate-700">
            <Link to="/" className="hover:text-slate-900 transition">Home</Link>
            <Link to="/products" className="hover:text-slate-900 transition">New Arrivals</Link>
            <Link to="/products?category=Living Room" className="hover:text-slate-900 transition">Living Room</Link>
            <Link to="/products?category=Dining" className="hover:text-slate-900 transition">Dining</Link>
            <Link to="/products?category=Bedroom" className="hover:text-slate-900 transition">Bedroom</Link>
            <Link to="/products?category=Decor" className="hover:text-slate-900 transition">Decor</Link>
            <Link to="/products?category=Sale" className="hover:text-slate-900 transition">Sale</Link>
            <Link to="/about" className="hover:text-slate-900 transition">About</Link>
            <Link to="/contact" className="hover:text-slate-900 transition">Contact</Link>
          </div>

          {/* Search + Actions */}
          <div className="flex items-center gap-3 md:gap-4">
            <div className="hidden xl:flex items-center bg-slate-100 border border-slate-200 rounded-full px-3 py-2 gap-2 min-w-[280px]">
              <Search className="w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearch}
                className="w-full bg-transparent border-none outline-none text-sm text-slate-700"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCartOpen(!cartOpen)}
              className="relative p-3 bg-slate-900 text-white rounded-2xl shadow-lg hover:bg-slate-800 transition"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
                  {cartItems}
                </span>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(isLoggedIn ? '/profile' : '/login')}
              className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-700 shadow-sm hover:border-slate-300 transition"
            >
              <User className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="xl:hidden p-3 bg-slate-100 rounded-2xl text-slate-700 hover:bg-slate-200 transition"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-white border-t border-slate-200 overflow-hidden"
            >
              <div className="px-4 py-5 space-y-3">
                <Link to="/" onClick={() => setMenuOpen(false)} className="block text-slate-700 font-semibold hover:text-slate-900 transition">Home</Link>
                <Link to="/products" onClick={() => setMenuOpen(false)} className="block text-slate-700 font-semibold hover:text-slate-900 transition">New Arrivals</Link>
                <Link to="/products?category=Living Room" onClick={() => setMenuOpen(false)} className="block text-slate-700 font-semibold hover:text-slate-900 transition">Living Room</Link>
                <Link to="/products?category=Dining" onClick={() => setMenuOpen(false)} className="block text-slate-700 font-semibold hover:text-slate-900 transition">Dining</Link>
                <Link to="/products?category=Bedroom" onClick={() => setMenuOpen(false)} className="block text-slate-700 font-semibold hover:text-slate-900 transition">Bedroom</Link>
                <Link to="/products?category=Decor" onClick={() => setMenuOpen(false)} className="block text-slate-700 font-semibold hover:text-slate-900 transition">Decor</Link>
                <Link to="/products?category=Sale" onClick={() => setMenuOpen(false)} className="block text-slate-700 font-semibold hover:text-slate-900 transition">Sale</Link>
                <Link to="/about" onClick={() => setMenuOpen(false)} className="block text-slate-700 font-semibold hover:text-slate-900 transition">About</Link>
                <Link to="/contact" onClick={() => setMenuOpen(false)} className="block text-slate-700 font-semibold hover:text-slate-900 transition">Contact</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          >
            <motion.div
              initial={{ x: 500 }}
              animate={{ x: 0 }}
              exit={{ x: 500 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={e => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl overflow-y-auto"
            >
              <div className="sticky top-0 bg-gradient-to-r from-amber-700 to-orange-600 text-white p-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold">🛒 Shopping Cart</h2>
                <motion.button
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  onClick={() => setCartOpen(false)}
                  className="text-white hover:text-amber-100 transition"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              <div className="p-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-5xl mb-4">📦</p>
                    <p className="text-gray-600 font-semibold text-lg mb-6">Your cart is empty</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => {
                        setCartOpen(false);
                        navigate('/products');
                      }}
                      className="w-full px-6 py-3 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-lg font-bold hover:shadow-lg transition"
                    >
                      Continue Shopping
                    </motion.button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                      {cart.map((item) => (
                        <motion.div 
                          key={item.id} 
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex justify-between items-start border-b border-gray-200 pb-4 hover:bg-gray-50 p-2 rounded-lg transition"
                        >
                          <div className="flex-1">
                            <p className="font-bold text-gray-800">{item.name}</p>
                            <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                            <p className="font-bold text-amber-700 mt-1">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.2, color: '#ef4444' }}
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 transition text-lg font-bold ml-2"
                          >
                            ✕
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>

                    <div className="border-t-2 border-gray-200 pt-6 mb-6">
                      <div className="flex justify-between items-center mb-6 bg-amber-50 p-4 rounded-lg">
                        <span className="text-lg font-bold text-gray-800">Total:</span>
                        <span className="text-3xl font-bold text-amber-700">Rs. {getTotalPrice().toLocaleString()}</span>
                      </div>

                      <div className="space-y-3">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            navigate('/checkout');
                            setCartOpen(false);
                          }}
                          className="w-full bg-gradient-to-r from-amber-700 to-orange-600 text-white py-4 rounded-lg font-bold hover:shadow-lg transition text-lg"
                        >
                          Proceed to Checkout
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setCartOpen(false);
                            navigate('/products');
                          }}
                          className="w-full text-amber-700 border-2 border-amber-700 py-3 rounded-lg font-bold hover:bg-amber-50 transition"
                        >
                          Continue Shopping
                        </motion.button>
                      </div>
                    </div>

                    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 text-center">
                      <p className="text-sm text-blue-800 font-semibold">✓ Free Delivery on Orders Above Rs. 50,000</p>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;