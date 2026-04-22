import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, Truck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const total = getTotalPrice();
  const subtotal = total;
  const shipping = subtotal > 5000 ? 0 : 350;
  const tax = Math.round(subtotal * 0.17);
  const finalTotal = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.button
          whileHover={{ x: -5 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-amber-700 hover:text-amber-800 font-bold mb-8 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Continue Shopping
        </motion.button>

        <h1 className="text-4xl font-bold text-slate-900 mb-12">Shopping Cart</h1>

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 bg-white rounded-2xl shadow-lg"
          >
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-8">Start adding some amazing furniture pieces!</p>
            <Link
              to="/products"
              className="inline-block bg-gradient-to-r from-amber-700 to-amber-600 text-white px-8 py-3 rounded-lg font-bold hover:from-amber-800 hover:to-amber-700 transition shadow-lg"
            >
              Shop Now
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-4"
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {cart.map((item, index) => (
                  <motion.div
                    key={item.id || index}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-6 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition flex gap-6"
                  >
                    {/* Product Image */}
                    <div className="w-24 h-24 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl flex items-center justify-center text-4xl flex-shrink-0 shadow-sm">
                      {item.image}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {item.material} • {item.color}
                      </p>
                      <p className="text-amber-700 font-bold">Rs. {item.price}</p>
                    </div>

                    {/* Quantity & Total */}
                    <div className="flex flex-col items-end justify-between">
                      <div className="flex items-center border-2 border-gray-200 rounded-lg bg-white">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1.5 hover:bg-gray-100 transition text-gray-600 font-bold"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-3 py-1.5 font-bold text-gray-700 border-l border-r border-gray-200">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1.5 hover:bg-gray-100 transition text-gray-600 font-bold"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm text-gray-600 mb-2">Total</p>
                        <p className="text-xl font-bold text-slate-900 mb-2">
                          Rs. {(item.price * item.quantity).toLocaleString()}
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 transition font-bold text-sm flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200 flex gap-2">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  className="flex-1 bg-white px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition text-sm">
                  Apply
                </button>
              </div>
            </motion.div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-2xl shadow-lg n p-6 sticky top-24 space-y-6">
                <h3 className="text-lg font-bold text-slate-900">Order Summary</h3>

                <div className="space-y-3 py-4 border-t border-b border-gray-100">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span className="font-bold">Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className={`font-bold ${shipping === 0 ? 'text-green-600' : 'text-amber-700'}`}>
                      {shipping === 0 ? 'FREE' : `Rs. ${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Tax (GST)</span>
                    <span className="font-bold">Rs. {tax.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-between text-xl font-bold text-slate-900 pt-4">
                  <span>Total Amount</span>
                  <span className="text-amber-700">Rs. {finalTotal.toLocaleString()}</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-gradient-to-r from-amber-700 to-amber-600 text-white py-4 rounded-xl font-bold hover:from-amber-800 hover:to-amber-700 transition shadow-lg flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  Proceed to Checkout
                </motion.button>

                <button
                  onClick={() => navigate('/products')}
                  className="w-full border-2 border-gray-200 py-3 rounded-xl font-bold text-gray-700 hover:border-amber-700 hover:text-amber-700 transition"
                >
                  Continue Shopping
                </button>

                {/* Info Cards */}
                <div className="space-y-3 pt-4 text-sm">
                  <div className="flex items-start gap-2 bg-blue-50 p-3 rounded-lg">
                    <Truck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <p className="text-blue-900">Free delivery on orders above Rs. 5000</p>
                  </div>
                  <div className="flex items-start gap-2 bg-green-50 p-3 rounded-lg">
                    <Sparkles className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <p className="text-green-900">30-day returns on all items</p>
                  </div>
                </div>

                <button
                  onClick={clearCart}
                  className="w-full text-red-600 hover:text-red-700 font-bold text-sm py-2 transition"
                >
                  Clear Cart
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;