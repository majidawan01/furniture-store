import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Email is required');
      return;
    }
    if (!email.includes('@')) {
      setError('Invalid email format');
      return;
    }
    setSubmitted(true);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Link to="/login" className="flex items-center gap-2 text-amber-700 mb-8 hover:text-amber-800">
          <ArrowLeft className="w-5 h-5" />
          Back to Login
        </Link>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
          {!submitted ? (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Forgot Password?</h1>
                <p className="text-gray-600">Enter your email and we'll send you instructions to reset your password.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      className={`w-full pl-10 pr-4 py-2.5 border-2 rounded-lg focus:outline-none transition ${
                        error ? 'border-red-500 focus:border-red-600' : 'border-gray-200 focus:border-amber-700'
                      }`}
                      placeholder="your@email.com"
                    />
                  </div>
                  {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-700 to-amber-600 text-white py-3 rounded-lg font-bold hover:from-amber-800 hover:to-amber-700 transition shadow-lg"
                >
                  Send Reset Link
                </motion.button>
              </form>

              <p className="text-center text-gray-600 text-sm mt-6">
                Remember your password?{' '}
                <Link to="/login" className="text-amber-700 hover:text-amber-800 font-bold">
                  Sign In
                </Link>
              </p>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-6"
              >
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              </motion.div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Check Your Email</h2>
              <p className="text-gray-600 mb-6">
                We've sent a password reset link to <br />
                <span className="font-bold text-slate-900">{email}</span>
              </p>
              <p className="text-sm text-gray-500 mb-8">
                The reset link will expire in 24 hours. If you don't see the email, check your spam folder.
              </p>

              <Link
                to="/login"
                className="inline-block bg-gradient-to-r from-amber-700 to-amber-600 text-white px-8 py-3 rounded-lg font-bold hover:from-amber-800 hover:to-amber-700 transition shadow-lg"
              >
                Back to Login
              </Link>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setEmail('');
                }}
                className="block w-full mt-4 text-amber-700 hover:text-amber-800 font-bold transition"
              >
                Try Another Email
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
