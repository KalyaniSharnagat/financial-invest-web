import React from 'react';
import { Award, Target, Globe, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Award className="w-8 h-8 text-blue-600" />, number: "10+", label: "Years Experience" },
    { icon: <Target className="w-8 h-8 text-blue-600" />, number: "500K+", label: "Active Users" },
    { icon: <Globe className="w-8 h-8 text-blue-600" />, number: "50+", label: "Countries" },
    { icon: <Clock className="w-8 h-8 text-blue-600" />, number: "24/7", label: "Support" }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white to-purple-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-0 w-40 h-40 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-1000"></div>
        <div className="absolute bottom-20 right-0 w-40 h-40 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-3000"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              About Our Investment Platform
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              We're revolutionizing the way people invest by making sophisticated financial tools
              accessible to everyone. Our platform combines institutional-grade technology with
              user-friendly design to democratize investing.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Founded by a team of financial experts and technology innovators, we're committed
              to helping you build wealth through smart, data-driven investment decisions.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">SEC-regulated and SIPC-insured</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">Advanced encryption and security protocols</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">Award-winning customer service</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-blue-50 to-purple-50 bg-opacity-60 backdrop-blur-sm p-8 rounded-2xl text-center hover:shadow-2xl transition-all duration-500 border border-white border-opacity-50 hover:transform hover:-translate-y-2 hover:bg-opacity-80"
              >
                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <div className="text-4xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mx-auto"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;