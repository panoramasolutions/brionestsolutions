import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Zap, Shield, Smartphone, TrendingUp, Clock, Leaf } from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Zap,
      title: 'Save on Electricity',
      description: 'Reduce your monthly electricity bills by up to 30% with smart scheduling and energy monitoring',
      stats: 'Average savings: ₹300-1,200/month',
      color: '#C9A961'
    },
    {
      icon: Shield,
      title: 'Enhanced Safety',
      description: 'Protect your family with gas leak alerts, motion detection, and real-time security monitoring',
      stats: '24/7 automated monitoring',
      color: '#5B7C99'
    },
    {
      icon: Smartphone,
      title: 'Control from Anywhere',
      description: 'Manage your entire home from your smartphone - lights, appliances, security, and more',
      stats: 'Works from anywhere in the world',
      color: '#4A6B84'
    },
    {
      icon: TrendingUp,
      title: 'Increase Property Value',
      description: 'Smart homes command 5-8% higher prices and sell 20-30% faster than traditional homes',
      stats: 'Higher resale value guaranteed',
      color: '#C9A961'
    },
    {
      icon: Clock,
      title: 'Save Time',
      description: 'Automate daily routines and eliminate repetitive tasks with intelligent scheduling',
      stats: 'Save 1-2 hours daily',
      color: '#5B7C99'
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly Living',
      description: 'Reduce your carbon footprint with optimized energy consumption and smart resource management',
      stats: 'Reduce CO₂ emissions by 25%',
      color: '#4A6B84'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFF9F0] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
            Why Choose BrioNest?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the transformative benefits of smart home automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index}
                className="border-2 border-[#E8D5B5] hover:border-[#C9A961] transition-all duration-300 hover:shadow-xl group bg-white"
              >
                <CardHeader>
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: `${benefit.color}20` }}
                  >
                    <Icon className="h-8 w-8" style={{ color: benefit.color }} />
                  </div>
                  <CardTitle className="text-xl text-[#2C3E50] mb-2">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {benefit.description}
                  </p>
                  <div 
                    className="inline-block px-4 py-2 rounded-lg text-sm font-semibold"
                    style={{ 
                      backgroundColor: `${benefit.color}15`,
                      color: benefit.color
                    }}
                  >
                    {benefit.stats}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
