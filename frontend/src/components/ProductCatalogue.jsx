import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Lightbulb, 
  Zap, 
  Wifi, 
  Camera, 
  Lock, 
  ThermometerSun, 
  Wind,
  Plug,
  Radio,
  AlertTriangle
} from 'lucide-react';

const ProductCatalogue = () => {
  const categories = [
    {
      id: 'switches',
      name: 'Smart Switches',
      products: [
        {
          icon: Lightbulb,
          name: 'Smart Light Switch',
          description: 'Control your lights from anywhere with app or voice',
          features: ['Wi-Fi enabled', 'Alexa & Google compatible', 'Scheduling', 'Energy monitoring'],
          price: '₹2,500',
          image: 'https://images.unsplash.com/photo-1729839206142-d03c98f921fd?w=400&q=80'
        },
        {
          icon: Zap,
          name: 'Smart Fan Regulator',
          description: 'Adjust fan speed remotely and set timers',
          features: ['4-speed control', 'Timer function', 'Voice control', 'Auto-off'],
          price: '₹3,200',
          image: 'https://images.unsplash.com/photo-1729839206142-d03c98f921fd?w=400&q=80'
        },
        {
          icon: Plug,
          name: 'Smart Power Socket',
          description: 'Convert any appliance into a smart device',
          features: ['Remote control', 'Energy tracking', 'Overload protection', 'Scheduling'],
          price: '₹1,800',
          image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=400&q=80'
        }
      ]
    },
    {
      id: 'sensors',
      name: 'Sensors & Safety',
      products: [
        {
          icon: Radio,
          name: 'Motion Sensor',
          description: 'Detect movement and trigger automation',
          features: ['360° detection', 'Battery powered', 'Smart alerts', 'Auto lights'],
          price: '₹1,500',
          image: 'https://images.unsplash.com/photo-1633194883650-df448a10d554?w=400&q=80'
        },
        {
          icon: AlertTriangle,
          name: 'Gas Leak Detector',
          description: 'Instant alerts for gas leaks to protect your family',
          features: ['Real-time alerts', 'Auto shut-off valve', 'App notifications', 'Battery backup'],
          price: '₹4,500',
          image: 'https://images.unsplash.com/photo-1633194883650-df448a10d554?w=400&q=80'
        },
        {
          icon: ThermometerSun,
          name: 'Temperature Sensor',
          description: 'Monitor and automate based on temperature',
          features: ['Humidity tracking', 'Auto AC control', 'Data logging', 'Alerts'],
          price: '₹2,200',
          image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=400&q=80'
        }
      ]
    },
    {
      id: 'security',
      name: 'Security Devices',
      products: [
        {
          icon: Camera,
          name: 'Smart Security Camera',
          description: 'HD surveillance with night vision and motion detection',
          features: ['1080p HD', 'Night vision', 'Motion alerts', 'Cloud storage'],
          price: '₹5,500',
          image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=400&q=80'
        },
        {
          icon: Lock,
          name: 'Smart Door Lock',
          description: 'Keyless entry with multiple access methods',
          features: ['Fingerprint', 'PIN code', 'RFID card', 'Remote unlock'],
          price: '₹12,000',
          image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=400&q=80'
        },
        {
          icon: Camera,
          name: 'Video Doorbell',
          description: 'See and speak to visitors from your phone',
          features: ['HD video', 'Two-way audio', 'Motion detection', 'Night vision'],
          price: '₹7,500',
          image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=400&q=80'
        }
      ]
    },
    {
      id: 'hubs',
      name: 'Control Hubs',
      products: [
        {
          icon: Wifi,
          name: 'Smart Home Hub',
          description: 'Central controller for all your smart devices',
          features: ['Connects 50+ devices', 'Voice control', 'Automation rules', 'App control'],
          price: '₹6,500',
          image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=400&q=80'
        },
        {
          icon: Radio,
          name: 'IR Universal Remote',
          description: 'Control all IR devices from one app',
          features: ['500+ brands', 'Voice control', 'Scenes', 'Scheduling'],
          price: '₹3,800',
          image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=400&q=80'
        }
      ]
    }
  ];

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-white to-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
            Product Catalogue
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our comprehensive range of smart home devices designed for modern Indian homes
          </p>
        </div>

        <Tabs defaultValue="switches" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full mb-8 bg-[#F4E4C1]/30 p-1">
            {categories.map((category) => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="data-[state=active]:bg-[#C9A961] data-[state=active]:text-white"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid md:grid-cols-3 gap-6">
                {category.products.map((product, index) => {
                  const Icon = product.icon;
                  return (
                    <Card 
                      key={index}
                      className="border-2 border-[#E8D5B5] hover:border-[#C9A961] transition-all duration-300 hover:shadow-lg overflow-hidden group"
                    >
                      <div className="relative h-48 overflow-hidden bg-[#F4E4C1]/20">
                        <img 
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-[#C9A961] text-white">{product.price}</Badge>
                        </div>
                      </div>
                      <CardHeader>
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-[#C9A961]/20 flex items-center justify-center">
                            <Icon className="h-6 w-6 text-[#C9A961]" />
                          </div>
                          <CardTitle className="text-xl text-[#2C3E50]">{product.name}</CardTitle>
                        </div>
                        <CardDescription className="text-base">
                          {product.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {product.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm text-gray-600">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#C9A961] mr-2"></div>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ProductCatalogue;
