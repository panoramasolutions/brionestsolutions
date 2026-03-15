import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = ({ scrollToConsultation }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=1920&q=80"
          alt="Modern Smart Home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C3E50]/90 via-[#2C3E50]/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-[#F4E4C1]/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in">
            <Sparkles className="h-5 w-5 text-[#C9A961]" />
            <span className="text-[#F4E4C1] font-medium">Smart Solutions for Modern Indian Homes</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up">
            Make Your Home
            <span className="block text-[#F4E4C1]">Smarter, Safer</span>
            <span className="block text-[#C9A961]">& Energy Efficient</span>
          </h1>

          <p className="text-xl text-gray-200 mb-8 leading-relaxed animate-slide-up-delay">
            Transform your living space with intelligent automation. Control your home from anywhere, 
            save on electricity bills, and protect your family with cutting-edge smart home technology 
            starting from just ₹20,000.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up-delay-2">
            <Button 
              size="lg"
              onClick={scrollToConsultation}
              className="bg-[#C9A961] hover:bg-[#B89851] text-white text-lg px-8 py-6 group"
            >
              Book Free Consultation
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 backdrop-blur-sm"
              onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Products
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 animate-fade-in-delay">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#C9A961] mb-2">20-30%</div>
              <div className="text-sm text-gray-200">Faster Sales</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#C9A961] mb-2">₹3,600</div>
              <div className="text-sm text-gray-200">Yearly Savings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#C9A961] mb-2">24/7</div>
              <div className="text-sm text-gray-200">Smart Control</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FFF9F0] to-transparent z-10"></div>
    </section>
  );
};

export default HeroSection;
