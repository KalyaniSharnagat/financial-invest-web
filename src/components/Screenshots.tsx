import React from 'react';
import { ArrowRight, CheckCircle, Download, CreditCard, PieChart, Shield, Users, Settings } from 'lucide-react';

const Screenshots = () => {

  const steps = [
    {
      step: 1,
      title: "Download & Sign Up",
      description: "Get started in under 2 minutes. Download our app and create your secure account with just your email.",
      image: "/screen-image6.png",
      icon: <Download className="w-6 h-6" />,
      highlight: "2 min setup",
      color: "emerald"
    },
    {
      step: 2,
      title: "Verify Your Identity",
      description: "Quick identity verification using your government ID. Bank-level security to keep your money safe.",
      image: "/screen-image2.png",
      icon: <Shield className="w-6 h-6" />,
      highlight: "Bank-level security",
      color: "blue"
    },
    {
      step: 3,
      title: "Add Your First Card",
      description: "Link your existing bank account or debit card. All transactions are encrypted and protected.",
      image: "/screen-image5.png",
      icon: <CreditCard className="w-6 h-6" />,
      highlight: "256-bit encryption",
      color: "purple"
    },
    {
      step: 4,
      title: "Explore Your Dashboard",
      description: "See all your accounts, spending insights, and financial goals in one beautiful, easy-to-use interface.",
      image: "/screen-image4.png",
      icon: <PieChart className="w-6 h-6" />,
      highlight: "Smart insights",
      color: "cyan"
    },
    {
      step: 5,
      title: "Send Money Instantly",
      description: "Send money to friends, pay bills, or transfer between accounts. All transactions are instant and free.",
      image: "/screen-image3.png",
      icon: <ArrowRight className="w-6 h-6" />,
      highlight: "Instant & Free",
      color: "indigo"
    },
    {
      step: 6,
      title: "Manage Your Finances",
      description: "Set budgets, track spending, save automatically, and watch your money grow with intelligent features.",
      image: "/screen-image1.png",
      icon: <Settings className="w-6 h-6" />,
      highlight: "Auto-save features",
      color: "orange"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string, text: string, border: string, hover: string } } = {
      emerald: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', hover: 'hover:bg-emerald-200' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200', hover: 'hover:bg-blue-200' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200', hover: 'hover:bg-purple-200' },
      cyan: { bg: 'bg-cyan-100', text: 'text-cyan-700', border: 'border-cyan-200', hover: 'hover:bg-cyan-200' },
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-700', border: 'border-indigo-200', hover: 'hover:bg-indigo-200' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200', hover: 'hover:bg-orange-200' }
    };
    return colors[color] || colors.emerald;
  };

  return (
    <section id="screenshots" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
            📱 Step-by-Step Tutorial
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 lg:mb-6">
            Get Started in 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block sm:inline">
              6 Simple Steps
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            Follow our easy tutorial to set up your account and start banking smarter. 
            Real screenshots from actual users who made the switch.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-200 via-purple-200 to-emerald-200 rounded-full"></div>

          <div className="space-y-12">
            {steps.map((step, index) => {
              const colorClasses = getColorClasses(step.color);
              const isEven = index % 2 === 0;

              return (
                <div key={step.step} className={`relative flex items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  {/* Step Number (Timeline) */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white border-4 border-blue-200 rounded-full items-center justify-center z-10 shadow-lg">
                    <div className={`w-8 h-8 ${colorClasses.bg} ${colorClasses.text} rounded-full flex items-center justify-center font-bold text-sm`}>
                      {step.step}
                    </div>
                  </div>

                  {/* Mobile Phone Image */}
                  <div className={`w-full lg:w-5/12 ${isEven ? 'lg:pr-16' : 'lg:pl-16'}`}>
                    <div className="flex justify-center">
                      {/* Phone mockup */}
                      <div className="relative w-64 h-[520px] bg-gradient-to-b from-gray-900 to-black rounded-[2.5rem] border-8 border-gray-800 shadow-2xl">
                        {/* Phone screen */}
                        <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-white">
                          {/* Step Badge on screen */}
                          <div className={`absolute top-4 left-4 z-10 flex items-center space-x-2 ${colorClasses.bg} ${colorClasses.border} border backdrop-blur-sm rounded-full px-3 py-2`}>
                            <div className={colorClasses.text}>{step.icon}</div>
                            <span className={`text-xs font-semibold ${colorClasses.text}`}>Step {step.step}</span>
                          </div>

                          {/* Highlight Badge */}
                          <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full px-2 py-1">
                            <span className="text-xs font-medium text-slate-700">{step.highlight}</span>
                          </div>

                          <img
                            src={step.image}
                            alt={step.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>

                        {/* Phone notch */}
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-5 bg-gray-900 rounded-b-xl"></div>
                      </div>
                    </div>
                  </div>

                  {/* Description on opposite side */}
                  <div className={`w-full lg:w-5/12 ${isEven ? 'lg:pl-16' : 'lg:pr-16'}`}>
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-lg">
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                      <p className="text-slate-600 leading-relaxed mb-6">{step.description}</p>

                      {/* Progress Indicator */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className={`w-5 h-5 ${colorClasses.text}`} />
                          <span className={`text-sm font-medium ${colorClasses.text}`}>Ready to try</span>
                        </div>
                        <div className={`w-16 h-1 ${colorClasses.bg} rounded-full`}></div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Step Number */}
                  <div className="lg:hidden flex items-center justify-center w-12 h-12 bg-white border-2 border-blue-200 rounded-full mr-4 shadow-md">
                    <span className={`font-bold text-sm ${colorClasses.text}`}>{step.step}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 space-y-8">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-100">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Ready to Start Your Banking Journey?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Join over 1 million users who have already made the switch to smarter, faster, and more secure banking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center"
              >
                Start Banking Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button
                onClick={() => {
                  const featuresSection = document.getElementById('features');
                  if (featuresSection) {
                    featuresSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-2xl text-lg font-semibold transition-all hover:shadow-lg flex items-center justify-center"
              >
                Learn More Features
              </button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3 text-slate-600">
              <Shield className="w-6 h-6 text-emerald-600" />
              <span className="font-medium">FDIC Insured</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-slate-600">
              <Users className="w-6 h-6 text-blue-600" />
              <span className="font-medium">1M+ Happy Users</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-slate-600">
              <CheckCircle className="w-6 h-6 text-purple-600" />
              <span className="font-medium">5-Star Rated</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Screenshots;