import React from 'react';
import { ArrowRight, Shield, Play, TrendingUp, Zap, Users, Star, CheckCircle } from 'lucide-react';

const HeroAttractive = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/50 to-indigo-900/80"></div>

        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-cyan-400/30 to-blue-500/30 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-full filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-indigo-400/25 to-cyan-500/25 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-32 pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh] lg:min-h-screen">

          {/* Left Content */}
          <div className="text-white space-y-6 lg:space-y-8 text-center lg:text-left order-first lg:order-first">
            {/* Mobile padding adjustment */}
            <div className="lg:hidden h-8"></div>
            {/* Trust Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full animate-fadeInUp">
              <Shield className="w-5 h-5 text-emerald-400 mr-3" />
              <span className="text-white/90 text-sm font-medium">🏆 Trusted by 1M+ users worldwide</span>
            </div>

            {/* Main Heading */}
            <div className="animate-fadeInUp animation-delay-200">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-4 lg:mb-6">
                <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent block">
                  The Future of
                </span>
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent block mt-2">
                  Banking is Here
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fadeInUp animation-delay-400">
              Experience seamless banking with AI-powered insights, instant transfers, and zero hidden fees.
              Join the financial revolution today.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fadeInUp animation-delay-600 justify-center lg:justify-start">
              <button
                onClick={() => scrollTo('contact')}
                className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-base sm:text-lg font-bold shadow-2xl hover:shadow-cyan-500/25 transition-all transform hover:scale-105 flex items-center justify-center w-full sm:w-auto"
              >
                Start Banking Now
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollTo('features')}
                className="group border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-base sm:text-lg font-semibold hover:bg-white/20 transition-all flex items-center justify-center w-full sm:w-auto"
              >
                <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 group-hover:scale-110 transition-transform" />
                Watch Demo
              </button>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeInUp animation-delay-800">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-white/90">Instant account setup</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-white/90">24/7 AI support</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-white/90">Bank-level security</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-white/90">Global transfers</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 animate-fadeInUp animation-delay-1000">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">1M+</div>
                <div className="text-white/70 text-sm">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">$10B+</div>
                <div className="text-white/70 text-sm">Transactions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">99.9%</div>
                <div className="text-white/70 text-sm">Uptime</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative animate-fadeInRight order-last lg:order-last">
            {/* Main Device Mockup */}
            <div className="relative flex justify-center">

              <div className="relative w-56 h-[450px] xs:w-60 xs:h-[480px] sm:w-72 sm:h-[580px] md:w-80 md:h-[640px] lg:w-80 lg:h-[640px] bg-gradient-to-b from-gray-900 to-black rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] border-3 sm:border-4 lg:border-8 border-gray-800 shadow-2xl mx-auto">

                {/* Phone screen */}
                <div className="relative w-full h-full rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-white">
                  {/* Real Banking App Screenshot */}
                  <img
                    src="/screen-image1.png"
                    alt="Banking App Screenshot"
                    className="w-full h-full object-cover"
                  />

                  {/* Overlay with app branding */}
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/30 via-transparent to-transparent p-2 sm:p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-white font-bold text-xs sm:text-sm bg-black/20 backdrop-blur-sm px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                        MyBank Pro
                      </div>
                      <div className="w-4 h-4 sm:w-6 sm:h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full border border-white/30"></div>
                    </div>
                  </div>

                  {/* Live indicator */}
                  <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 flex items-center space-x-1 sm:space-x-2 bg-emerald-500/90 backdrop-blur-sm text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-medium">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-pulse"></div>
                    <span className="hidden sm:inline">Live Banking</span>
                    <span className="sm:hidden">Live</span>
                  </div>
                </div>

                {/* Phone notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-4 sm:w-28 sm:h-5 lg:w-32 lg:h-6 bg-gray-900 rounded-b-lg lg:rounded-b-xl"></div>
              </div>

              {/* Floating elements with real images - Hidden on mobile for cleaner look */}
              <div className="hidden sm:block absolute -top-8 -left-8 w-16 h-16 lg:w-20 lg:h-20 rounded-xl lg:rounded-2xl shadow-2xl animate-float overflow-hidden border-2 border-white/20">
                {/* <img src="/screen-image2.png" alt="Security" className="w-full h-full object-cover" /> */}
                <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                  <Shield className="w-4 h-4 lg:w-6 lg:h-6 text-white drop-shadow-lg" />
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-4 -right-4 w-14 h-14 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl shadow-2xl animate-float animation-delay-2000 overflow-hidden border-2 border-white/20">
                {/* <img src="/screen-image3.png" alt="Features" className="w-full h-full object-cover" /> */}
                <div className="absolute inset-0 bg-purple-500/20 flex items-center justify-center">
                  <Star className="w-3 h-3 lg:w-4 lg:h-4 text-white drop-shadow-lg" />
                </div>
              </div>

              <div className="hidden lg:block absolute top-1/3 -left-12 w-20 h-20 lg:w-24 lg:h-24 rounded-xl lg:rounded-2xl shadow-2xl animate-float animation-delay-4000 overflow-hidden border-2 border-white/20">
                {/* <img src="/screen-image4.png" alt="Analytics" className="w-full h-full object-cover" /> */}
                <div className="absolute inset-0 bg-indigo-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 lg:w-6 lg:h-6 text-white drop-shadow-lg" />
                </div>
              </div>

              {/* Additional mini preview */}
              <div className="hidden md:block absolute top-10 -right-6 lg:-right-8 w-12 h-20 lg:w-14 lg:h-24 rounded-lg lg:rounded-xl shadow-xl animate-float animation-delay-1000 overflow-hidden border border-white/30  flex items-center justify-center">

                <TrendingUp className="w-5 h-5 lg:w-6 lg:h-6 text-white drop-shadow-lg" />

              </div>
            </div>

            {/* Background decoration */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full filter blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="white"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="white"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="white"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroAttractive;
