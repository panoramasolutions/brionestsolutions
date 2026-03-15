import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Check, Star, ArrowRight } from 'lucide-react';

const PricingSection = ({ scrollToConsultation }) => {
  const packages = [
    {
      name: 'Basic Smart',
      price: '₹20,000',
      description: 'Perfect for starting your smart home journey',
      features: [
        '5 Smart Switches',
        '2 Smart Plugs',
        'Mobile App Control',
        'Alexa & Google Support',
        'Basic Automation',
        'Free Installation',
        '1 Year Support'
      ],
      popular: false,
      color: '#5B7C99'
    },
    {
      name: 'Smart Energy',
      price: '₹45,000',
      description: 'Optimize energy consumption and save money',
      features: [
        '10 Smart Switches',
        '4 Smart Plugs',
        '3 Motion Sensors',
        'Energy Monitoring Dashboard',
        'Advanced Scheduling',
        'Gas Leak Detector',
        'Free Installation & Setup',
        '1 Year Priority Support'
      ],
      popular: true,
      color: '#C9A961'
    },
    {
      name: 'Whole Home',
      price: '₹80,000',
      description: 'Complete home automation with security',
      features: [
        'Unlimited Smart Switches',
        '8 Smart Plugs',
        '5 Motion Sensors',
        'Smart Security Cameras (2)',
        'Smart Door Lock',
        'Video Doorbell',
        'Central Smart Hub',
        'Gas & Smoke Detectors',
        'Complete Automation',
        'Free Installation & Training',
        '2 Years Premium Support'
      ],
      popular: false,
      color: '#4A6B84'
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-white to-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
            Smart Home Packages
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect package for your home. All packages include free installation and support
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card 
              key={index}
              className={`relative border-2 transition-all duration-300 hover:shadow-2xl ${
                pkg.popular 
                  ? 'border-[#C9A961] shadow-xl scale-105 bg-gradient-to-br from-white to-[#F4E4C1]/20' 
                  : 'border-[#E8D5B5] hover:border-[#C9A961] bg-white'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-[#C9A961] text-white px-4 py-1 text-sm">
                    <Star className="h-3 w-3 inline mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl text-[#2C3E50] mb-2">{pkg.name}</CardTitle>
                <CardDescription className="text-base mb-4">
                  {pkg.description}
                </CardDescription>
                <div className="mt-4">
                  <div className="text-5xl font-bold" style={{ color: pkg.color }}>
                    {pkg.price}
                  </div>
                  <div className="text-sm text-gray-600 mt-2">One-time payment</div>
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <div 
                        className="w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0"
                        style={{ backgroundColor: `${pkg.color}20` }}
                      >
                        <Check className="h-3 w-3" style={{ color: pkg.color }} />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  onClick={scrollToConsultation}
                  className={`w-full text-white group ${
                    pkg.popular 
                      ? 'bg-[#C9A961] hover:bg-[#B89851]' 
                      : 'bg-[#5B7C99] hover:bg-[#4A6B84]'
                  }`}
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="border-2 border-[#E8D5B5] bg-gradient-to-r from-[#F4E4C1]/30 to-[#FFF9F0] max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">
                Need a Custom Solution?
              </h3>
              <p className="text-gray-700 mb-6">
                Every home is unique. We offer customized packages tailored to your specific needs and budget. 
                Book a free consultation to discuss your requirements.
              </p>
              <Button 
                onClick={scrollToConsultation}
                size="lg"
                className="bg-[#C9A961] hover:bg-[#B89851] text-white"
              >
                Schedule Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
