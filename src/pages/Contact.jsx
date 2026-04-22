import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will contact you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="min-h-[calc(100vh-80px)] bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 items-start">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-600 font-semibold">Contact Us</p>
            <h1 className="text-5xl font-bold text-slate-900 leading-tight">Let’s build your premium furniture space together.</h1>
            <p className="text-lg text-slate-600 leading-8">Have questions about a product, delivery, or a custom requirement? Share your details and our team will get back to you quickly.</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 shadow-lg border border-slate-200">
                <p className="text-2xl font-bold text-slate-900">Call Us</p>
                <p className="mt-2 text-sm text-slate-600">+92 300 1234567</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-lg border border-slate-200">
                <p className="text-2xl font-bold text-slate-900">Email</p>
                <p className="mt-2 text-sm text-slate-600">info@majidawaninteriors.com</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[40px] bg-white p-8 shadow-2xl border border-slate-200">
            <div className="space-y-5">
              <label className="block">
                <span className="text-sm font-semibold text-slate-900">Your Name</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-900">Email Address</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-900">Message</span>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <button type="submit" className="w-full rounded-3xl bg-slate-900 px-6 py-4 text-white text-sm font-bold hover:bg-slate-800 transition">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
