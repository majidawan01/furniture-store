import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, CheckCircle, Truck, CreditCard, Package, MapPin, Phone, Mail, ArrowLeft } from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getTotalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    // Shipping
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',

    // Payment
    paymentMethod: 'cod',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const [errors, setErrors] = useState({});

  const validateShippingStep = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.addressLine1) newErrors.addressLine1 = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.zipCode) newErrors.zipCode = 'Zip code is required';
    return newErrors;
  };

  const validatePaymentStep = () => {
    const newErrors = {};
    if (formData.paymentMethod === 'card') {
      if (!formData.cardName) newErrors.cardName = 'Card holder name is required';
      if (!formData.cardNumber) newErrors.cardNumber = 'Card number is required';
      if (!formData.expiry) newErrors.expiry = 'Expiry is required';
      if (!formData.cvv) newErrors.cvv = 'CVV is required';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleStepNext = () => {
    if (step === 1) {
      const newErrors = validateShippingStep();
      if (Object.keys(newErrors).length === 0) {
        setStep(2);
        setErrors({});
      } else {
        setErrors(newErrors);
      }
    } else if (step === 2) {
      const newErrors = validatePaymentStep();
      if (Object.keys(newErrors).length === 0) {
        setStep(3);
        setErrors({});
      } else {
        setErrors(newErrors);
      }
    }
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  const total = getTotalPrice();
  const shipping = total > 5000 ? 0 : 350;
  const tax = Math.round(total * 0.17);
  const finalTotal = total + shipping + tax;

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-6"
          >
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto" />
          </motion.div>

          <h1 className="text-4xl font-bold text-slate-900 mb-2">Order Confirmed!</h1>
          <p className="text-gray-600 mb-2">Thank you for your purchase</p>
          <p className="text-sm text-gray-500 mb-8">Your order has been successfully placed. You'll receive a confirmation email shortly.</p>

          <div className="bg-white rounded-xl p-6 mb-8 shadow-lg border-2 border-green-200">
            <p className="text-gray-600 text-sm mb-1">Order ID</p>
            <p className="text-2xl font-bold text-slate-900">#LF{Math.random().toString().slice(2, 11)}</p>
          </div>

          <p className="text-gray-600 text-sm">Redirecting to home in a moment...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.button
          whileHover={{ x: -5 }}
          onClick={() => navigate('/cart')}
          className="flex items-center gap-2 text-amber-700 hover:text-amber-800 font-bold mb-8 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Cart
        </motion.button>

        <h1 className="text-4xl font-bold text-slate-900 mb-12">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            {/* Progress Steps */}
            <div className="flex gap-4 mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${
                      step >= s
                        ? 'bg-amber-700 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {step > s ? <CheckCircle className="w-6 h-6" /> : s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`w-12 h-1 mx-2 transition ${step > s ? 'bg-amber-700' : 'bg-gray-200'}`}
                    ></div>
                  )}
                </div>
              ))}
            </div>

            {/* Step Labels */}
            <div className="grid grid-cols-3 gap-4 mb-12">
              <div className={`text-center pb-4 ${step === 1 ? 'border-b-2 border-amber-700' : 'border-b-2 border-gray-200'}`}>
                <p className={`font-bold ${step === 1 ? 'text-amber-700' : 'text-gray-600'}`}>Shipping Address</p>
              </div>
              <div className={`text-center pb-4 ${step === 2 ? 'border-b-2 border-amber-700' : 'border-b-2 border-gray-200'}`}>
                <p className={`font-bold ${step === 2 ? 'text-amber-700' : 'text-gray-600'}`}>Payment Method</p>
              </div>
              <div className={`text-center pb-4 ${step >= 3 ? 'border-b-2 border-amber-700' : 'border-b-2 border-gray-200'}`}>
                <p className={`font-bold ${step >= 3 ? 'text-amber-700' : 'text-gray-600'}`}>Review & Confirm</p>
              </div>
            </div>

            {/* Step 1: Shipping Address */}
            <AnimatePresence>
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-2xl shadow-lg p-8 mb-8"
                >
                  <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-amber-700" />
                    Shipping Address
                  </h2>

                  <div className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                            errors.firstName ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                          }`}
                          placeholder="John"
                        />
                        {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                            errors.lastName ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                          }`}
                          placeholder="Doe"
                        />
                        {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                            errors.email ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                          }`}
                          placeholder="john@example.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                            errors.phone ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                          }`}
                          placeholder="+92 300 1234567"
                        />
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Address Line 1</label>
                      <input
                        type="text"
                        name="addressLine1"
                        value={formData.addressLine1}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                          errors.addressLine1 ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                        }`}
                        placeholder="House No. 123, Street Name"
                      />
                      {errors.addressLine1 && <p className="text-red-500 text-sm mt-1">{errors.addressLine1}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Address Line 2 (Optional)</label>
                      <input
                        type="text"
                        name="addressLine2"
                        value={formData.addressLine2}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-700 transition"
                        placeholder="Apartment, suite, etc."
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                            errors.city ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                          }`}
                          placeholder="Karachi"
                        />
                        {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">State</label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-700 transition"
                          placeholder="Sindh"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Zip Code</label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                            errors.zipCode ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                          }`}
                          placeholder="74200"
                        />
                        {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={handleStepNext}
                    className="w-full mt-8 bg-gradient-to-r from-amber-700 to-amber-600 text-white py-4 rounded-xl font-bold hover:from-amber-800 hover:to-amber-700 transition shadow-lg flex items-center justify-center gap-2"
                  >
                    Continue to Payment
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Step 2: Payment Method */}
            <AnimatePresence>
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-2xl shadow-lg p-8 mb-8"
                >
                  <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                    <CreditCard className="w-6 h-6 text-amber-700" />
                    Payment Method
                  </h2>

                  <div className="space-y-4 mb-8">
                    {/* COD */}
                    <label className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                      formData.paymentMethod === 'cod'
                        ? 'border-amber-700 bg-amber-50'
                        : 'border-gray-200 hover:border-amber-300'
                    }`}>
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cod"
                          checked={formData.paymentMethod === 'cod'}
                          onChange={handleChange}
                          className="w-5 h-5"
                        />
                        <div>
                          <p className="font-bold text-gray-800">Cash on Delivery (COD)</p>
                          <p className="text-sm text-gray-600">Pay when you receive your order</p>
                        </div>
                      </div>
                    </label>

                    {/* Card Payment */}
                    <label className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                      formData.paymentMethod === 'card'
                        ? 'border-amber-700 bg-amber-50'
                        : 'border-gray-200 hover:border-amber-300'
                    }`}>
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={formData.paymentMethod === 'card'}
                          onChange={handleChange}
                          className="w-5 h-5"
                        />
                        <div>
                          <p className="font-bold text-gray-800">Credit / Debit Card</p>
                          <p className="text-sm text-gray-600">Secure payment with your card</p>
                        </div>
                      </div>
                    </label>
                  </div>

                  {/* Card Details */}
                  {formData.paymentMethod === 'card' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gray-50 p-6 rounded-xl space-y-4 mb-8"
                    >
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Cardholder Name</label>
                        <input
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                            errors.cardName ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                          }`}
                          placeholder="John Doe"
                        />
                        {errors.cardName && <p className="text-red-500 text-sm mt-1">{errors.cardName}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Card Number</label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                            errors.cardNumber ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                          }`}
                          placeholder="1234 5678 9010 1112"
                        />
                        {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Expiry (MM/YY)</label>
                          <input
                            type="text"
                            name="expiry"
                            value={formData.expiry}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                              errors.expiry ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                            }`}
                            placeholder="12/25"
                          />
                          {errors.expiry && <p className="text-red-500 text-sm mt-1">{errors.expiry}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">CVV</label>
                          <input
                            type="text"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                              errors.cvv ? 'border-red-500' : 'border-gray-200 focus:border-amber-700'
                            }`}
                            placeholder="123"
                          />
                          {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 border-2 border-gray-200 py-3 rounded-xl font-bold text-gray-700 hover:border-amber-700 hover:text-amber-700 transition"
                    >
                      Back
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={handleStepNext}
                      className="flex-1 bg-gradient-to-r from-amber-700 to-amber-600 text-white py-3 rounded-xl font-bold hover:from-amber-800 hover:to-amber-700 transition shadow-lg flex items-center justify-center gap-2"
                    >
                      Review Order
                      <ChevronRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Step 3: Review & Confirm */}
            <AnimatePresence>
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-2xl shadow-lg p-8 mb-8 space-y-8"
                >
                  {/* Shipping Details */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-amber-700" />
                      Shipping Address
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700">{formData.firstName} {formData.lastName}</p>
                      <p className="text-gray-600">{formData.addressLine1}</p>
                      {formData.addressLine2 && <p className="text-gray-600">{formData.addressLine2}</p>}
                      <p className="text-gray-600">{formData.city}, {formData.state} {formData.zipCode}</p>
                      <p className="text-gray-600 mt-2">{formData.email}</p>
                      <p className="text-gray-600">{formData.phone}</p>
                    </div>
                    <button
                      onClick={() => setStep(1)}
                      className="text-amber-700 hover:text-amber-800 text-sm font-bold mt-2"
                    >
                      Edit Address
                    </button>
                  </div>

                  {/* Payment Details */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-amber-700" />
                      Payment Method
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-bold text-gray-800">
                        {formData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit/Debit Card'}
                      </p>
                      {formData.paymentMethod === 'card' && (
                        <p className="text-gray-600">{formData.cardName}</p>
                      )}
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="text-amber-700 hover:text-amber-800 text-sm font-bold mt-2"
                    >
                      Change Payment Method
                    </button>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 border-2 border-gray-200 py-3 rounded-xl font-bold text-gray-700 hover:border-amber-700 hover:text-amber-700 transition"
                    >
                      Back
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={handlePlaceOrder}
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-500 text-white py-3 rounded-xl font-bold hover:from-green-700 hover:to-green-600 transition shadow-lg flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Place Order
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Order Summary Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 space-y-6">
              <h3 className="text-lg font-bold text-slate-900">Order Summary</h3>

              <div className="space-y-3 max-h-60 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-start text-sm">
                    <div>
                      <p className="font-bold text-gray-800">{item.name}</p>
                      <p className="text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-gray-800">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-bold">Rs. {total.toLocaleString()}</span>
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

              <div className="border-t pt-4 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-amber-700">Rs. {finalTotal.toLocaleString()}</span>
              </div>

              <div className="bg-green-50 p-3 rounded-lg border border-green-200 text-sm text-green-800">
                <p className="font-bold mb-1">✓ Secure Checkout</p>
                <p>Your payment information is encrypted and secure</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;