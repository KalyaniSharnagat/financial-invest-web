import React from 'react';
import { BarChart3, PieChart, Smartphone, Bell, DollarSign, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <BarChart3 className="w-8 h-8 text-emerald-600" />,
      title: "Smart Analytics",
      description: "Real-time insights into your spending patterns, savings goals, and financial health with AI-powered recommendations"
    },
    {
      icon: <PieChart className="w-8 h-8 text-blue-600" />,
      title: "Instant Transfers",
      description: "Send money instantly to friends, family, or businesses with zero fees and bank-level security"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-cyan-600" />,
      title: "Mobile Banking",
      description: "Complete banking in your pocket - check balances, pay bills, deposit checks, and manage accounts anywhere"
    },
    {
      icon: <Bell className="w-8 h-8 text-indigo-600" />,
      title: "Smart Notifications",
      description: "Stay informed with intelligent alerts for transactions, low balances, bill reminders, and security updates"
    },
    {
      icon: <DollarSign className="w-8 h-8 text-green-600" />,
      title: "Zero Fees",
      description: "No monthly maintenance fees, no overdraft fees, no ATM fees worldwide - banking should be free"
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: "24/7 Support",
      description: "Get help anytime with our award-winning customer support team and comprehensive online help center"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Powerful Features for Smart Investing
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge technology with proven investment strategies 
            to help you achieve your financial goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white bg-opacity-60 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:-translate-y-3 border border-white border-opacity-50 hover:bg-opacity-80"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;