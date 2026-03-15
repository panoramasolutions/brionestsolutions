import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Building2, Users, UserCheck, TrendingUp, Zap, Shield } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: Building2,
      title: 'For Builders',
      description: 'Enhance property value and accelerate sales with smart home integration',
      features: [
        '20-30% faster project sales',
        '5-8% higher property valuation',
        '₹3,000-₹5,000 commission per home',
        'Zero operational effort',
        'Complete installation support'
      ],
      color: '#5B7C99'
    },
    {
      icon: Users,
      title: 'For Direct Customers',
      description: 'Transform your home into a smart living space with affordable solutions',
      features: [
        'Starting from just ₹20,000',
        'Free installation & app setup',
        '1-year dedicated support',
        'Start with one room, expand anytime',
        'Monthly electricity savings'
      ],
      color: '#C9A961'
    },
    {
      icon: UserCheck,
      title: 'Referral Program',
      description: 'Earn rewards by referring smart home solutions to friends and family',
      features: [
        'Attractive commission structure',
        'Support for referred customers',
        'Easy referral tracking',
        'Quick payout process',
        'Exclusive partner benefits'
      ],
      color: '#4A6B84'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
            Who We Serve
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tailored smart home solutions for builders, homeowners, and our trusted referral partners
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index}
                className="border-2 border-[#E8D5B5] hover:border-[#C9A961] transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-gradient-to-br from-white to-[#FFF9F0]"
              >
                <CardHeader>
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${service.color}20` }}
                  >
                    <Icon className="h-8 w-8" style={{ color: service.color }} />
                  </div>
                  <CardTitle className="text-2xl text-[#2C3E50]">{service.title}</CardTitle>
                  <CardDescription className="text-base text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div 
                          className="w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0"
                          style={{ backgroundColor: `${service.color}20` }}
                        >
                          <div 
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: service.color }}
                          ></div>
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
