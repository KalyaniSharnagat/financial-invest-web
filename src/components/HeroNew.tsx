import React from 'react';
import { ArrowRight, Shield, Play, CheckCircle, Search } from 'lucide-react';

// Unique, clean white-themed Hero with split layout and screenshot mosaic
const HeroNew = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative bg-white">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* subtle blobs */}
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] bg-slate-100 rounded-full blur-3xl" />
        <div className="absolute top-40 -right-24 w-[24rem] h-[24rem] bg-blue-50 rounded-full blur-3xl" />
        {/* radial glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] bg-gradient-radial from-slate-100 to-transparent rounded-full" />
        {/* light grid overlay */}
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#33415514_1px,transparent_1px),linear-gradient(90deg,#33415514_1px,transparent_1px)] [background-size:28px_28px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            {/* Trust chip */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 mb-6">
              <Shield className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700">Bank‑grade security & zero hidden fees</span>
            </div>

            <h1 className="hero-title text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-4">
              A modern bank for
              <span className="relative inline-block">
                <span className="mx-2">everyday money</span>
                <span className="absolute left-0 right-0 -bottom-1 h-3 bg-gradient-to-r from-emerald-200 to-cyan-200 rounded-full -z-10"></span>
              </span>
            </h1>

            <p className="hero-subtitle text-lg md:text-xl text-slate-600 leading-relaxed mb-8 max-w-xl">
              Open in minutes. Spend smarter, save faster, and see everything in one clean, powerful app.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8">
              <button
                onClick={() => scrollTo('contact')}
                className="group bg-slate-900 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-slate-800 transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl inline-flex items-center justify-center border border-slate-900"
              >
                Open account
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo('features')}
                className="group border-2 border-slate-300 bg-white text-slate-900 px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-slate-100 hover:border-slate-400 transition-all hover:shadow-lg inline-flex items-center justify-center"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                See features
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span className="text-sm">FDIC insured up to $250k</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span className="text-sm">500K+ happy customers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span className="text-sm">24/7 human support</span>
              </div>
            </div>
          </div>

          {/* Right: Layered device mockups */}
          <div className="relative h-[28rem] md:h-[32rem]">
            {/* Base card */}
            <div className="absolute inset-0 bg-white rounded-3xl border border-slate-200 shadow-xl" />
            {/* Layer 1 */}
            <div className="absolute left-6 right-6 top-6 h-56 md:h-64 rounded-2xl overflow-hidden border border-slate-200 rotate-[-2deg] shadow-lg">
              <img src="/screen-image1.jfif" alt="Overview" className="w-full h-full object-cover" loading="lazy" />
            </div>
            {/* Layer 2 */}
            <div className="absolute left-10 right-10 top-40 md:top-48 h-40 md:h-48 rounded-2xl overflow-hidden border border-slate-200 rotate-[3deg] shadow-lg">
              <img src="/screen-image2.jfif" alt="Insights" className="w-full h-full object-cover" loading="lazy" />
            </div>
            {/* Phone mock */}
            <div className="absolute right-6 bottom-6 w-28 md:w-36 h-52 md:h-64 rounded-[2rem] border-4 border-slate-900 bg-white overflow-hidden shadow-2xl">
              <img src="/screen-image3.jfif" alt="Mobile" className="w-full h-full object-cover" loading="lazy" />
            </div>

            {/* Floating stat */}
            <div className="hidden md:flex absolute -top-4 -left-4 bg-white border border-slate-200 shadow-xl rounded-2xl px-4 py-3 items-center gap-3 animate-float">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 font-bold inline-flex items-center justify-center">+$</div>
              <div>
                <div className="text-slate-900 font-semibold text-sm">Savings boosted</div>
                <div className="text-slate-500 text-xs">+18% this month</div>
              </div>
            </div>
          </div>
        </div>
        {/* Trusted logos strip */}
        <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 items-center opacity-70">
          <img src="/image.png" alt="Logo" className="h-8 object-contain mx-auto" />
          <img src="/image.png" alt="Logo" className="h-8 object-contain mx-auto" />
          <img src="/image.png" alt="Logo" className="h-8 object-contain mx-auto" />
          <img src="/image.png" alt="Logo" className="h-8 object-contain mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default HeroNew;

