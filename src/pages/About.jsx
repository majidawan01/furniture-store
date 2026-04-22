import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-amber-600 font-semibold">About Majid Awan</p>
            <h1 className="text-5xl font-bold text-slate-900 leading-tight">Crafting premium interiors with elegant furniture design.</h1>
            <p className="text-lg text-slate-600 leading-8">At Majid Awan Furniture Studio, we deliver luxury furniture experiences shaped for modern homes in Pakistan. Our collection is designed to combine comfort, craftsmanship, and premium materials into every room.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-8 shadow-lg border border-slate-200">
                <p className="text-3xl font-bold text-amber-700">10+</p>
                <p className="mt-2 text-sm text-slate-500">Years of curated furniture styling</p>
              </div>
              <div className="rounded-3xl bg-white p-8 shadow-lg border border-slate-200">
                <p className="text-3xl font-bold text-amber-700">500+</p>
                <p className="mt-2 text-sm text-slate-500">Happy customers served</p>
              </div>
            </div>
          </div>

          <div className="rounded-[40px] overflow-hidden bg-gradient-to-br from-amber-100 via-white to-slate-100 shadow-2xl border border-white/80 p-8">
            <div className="space-y-5">
              <div className="rounded-3xl bg-white p-6 shadow-inner border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-3">Our Vision</h2>
                <p className="text-sm text-slate-600 leading-7">To become Pakistan’s most trusted premium furniture showcase with elegant, modern designs that uplift every home.</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-inner border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-3">Our Approach</h2>
                <p className="text-sm text-slate-600 leading-7">We select every piece for quality, style, and lasting comfort. Each collection is curated for a luxurious user experience from browsing to delivery.</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-inner border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-3">Get Started</h2>
                <p className="text-sm text-slate-600 leading-7">Explore our showroom online and discover furniture that defines your signature living space.</p>
                <Link to="/products" className="inline-flex items-center justify-center mt-5 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition">Browse Collection</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
