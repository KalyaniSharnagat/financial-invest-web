import React from 'react';
import { TrendingUp, Shield, Zap, BarChart3, DollarSign, PieChart, ArrowRight, Play, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen bg-white overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-50 rounded-full filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-50 rounded-full filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-50 rounded-full filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      {/* Subtle floating accents for white theme */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-slate-100 rounded-full blur-3xl"></div>
        <div className="absolute top-24 right-10 w-64 h-64 bg-blue-50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-emerald-50 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Content */}
          <div className="text-left lg:pr-8">
            {/* Trust badge */}
            <div className="inline-flex items-center px-6 py-2.5 bg-emerald-50 rounded-full border border-emerald-200 mb-8 animate-fadeInUp">
              <Shield className="w-5 h-5 text-emerald-600 mr-2" />
              <span className="text-emerald-700 text-sm font-medium">Trusted by 500K+ banking customers</span>
            </div>

            <h1 className="hero-title text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 animate-fadeInUp animation-delay-200">
              Banking that’s
              <span className="block bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">simple, smart,</span>
              <span className="block text-slate-700 font-semibold">and secure</span>
            </h1>

            <p className="hero-subtitle text-lg md:text-xl text-slate-600 mb-8 leading-relaxed animate-fadeInUp animation-delay-400">
              Open an account in minutes. Manage money effortlessly. Enjoy zero hidden fees and industry-leading security.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fadeInUp animation-delay-600">
              <button
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group bg-slate-900 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-slate-800 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center"
              >
                Open Account
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => {
                  const featuresSection = document.getElementById('features');
                  if (featuresSection) {
                    featuresSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group border-2 border-slate-300 text-slate-900 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-slate-50 transition-all flex items-center justify-center"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                See Features
              </button>
            </div>

            {/* Banking Stats */}
            <div className="stats-grid grid grid-cols-3 gap-6 md:gap-8 animate-fadeInUp animation-delay-800">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900 mb-1">500K+</div>
                <div className="text-slate-500 text-sm">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900 mb-1">$5B+</div>
                <div className="text-slate-500 text-sm">Deposits Secured</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900 mb-1">99.9%</div>
                <div className="text-slate-500 text-sm">Uptime</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative animate-fadeInRight">
            {/* Main Dashboard Mockup */}
            <div className="relative bg-white rounded-3xl p-8 border border-slate-200 shadow-xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-slate-900 font-semibold">Portfolio Value</div>
                    <div className="text-slate-500 text-sm">Total Balance</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-900">$125,430</div>
                  <div className="text-emerald-600 text-sm flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +12.5%
                  </div>
                </div>
              </div>

              {/* Chart Area */}
              <div className="bg-slate-50 rounded-2xl p-6 mb-6 border border-slate-200">
                <div className="h-40 relative overflow-hidden">
                  {/* Animated Chart Lines */}
                  <svg className="w-full h-full" viewBox="0 0 300 100">
                    <defs>
                      <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,80 Q50,60 100,50 T200,30 T300,40"
                      stroke="#2563EB"
                      strokeWidth="3"
                      fill="none"
                      className="animate-draw-line"
                    />
                    <path
                      d="M0,80 Q50,60 100,50 T200,30 T300,40 L300,100 L0,100 Z"
                      fill="url(#chartGradient)"
                      className="animate-fill-area"
                    />
                  </svg>
                </div>
              </div>

              {/* Portfolio Items */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">BTC</span>
                    </div>
                    <div>
                      <div className="text-white font-medium">Bitcoin</div>
                      <div className="text-gray-400 text-sm">0.5 BTC</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-900 font-semibold">$45,230</div>
                    <div className="text-emerald-600 text-sm">+8.2%</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">ETH</span>
                    </div>
                    <div>
                      <div className="text-white font-medium">Ethereum</div>
                      <div className="text-gray-400 text-sm">12.3 ETH</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-900 font-semibold">$32,180</div>
                    <div className="text-emerald-600 text-sm">+15.7%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Device preview image for realism */}
            <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-xl overflow-hidden shadow-2xl border border-slate-200">
              <img src="/screen-image3.jfif" alt="App preview" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-16 animate-fadeInUp animation-delay-1000">
          <div className="group flex flex-col items-center p-8 bg-white rounded-2xl border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-slate-900">Smart Analytics</h3>
            <p className="text-slate-600 text-center leading-relaxed">Understand spending, track goals, and optimize savings with clear insights</p>
          </div>

          <div className="group flex flex-col items-center p-8 bg-white rounded-2xl border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-slate-900">Bank‑Level Security</h3>
            <p className="text-slate-600 text-center leading-relaxed">256‑bit encryption, biometric logins, and proactive fraud monitoring</p>
          </div>

          <div className="group flex flex-col items-center p-8 bg-white rounded-2xl border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-slate-900">Lightning Fast</h3>
            <p className="text-slate-600 text-center leading-relaxed">Instant transfers and real‑time updates with industry‑leading uptime</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;