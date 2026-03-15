import React from 'react';
import { Home as HomeIcon, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2C3E50] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <HomeIcon className="h-8 w-8 text-[#C9A961]" />
              <span className="text-xl font-bold">BrioNest Solutions</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transforming homes across India with intelligent automation solutions. 
              Making your home smarter, safer, and more energy-efficient.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#C9A961]">Quick Links</h3>
            <ul className="space-y-2">
              {['Services', 'Products', 'Pricing', 'About Us', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-400 hover:text-[#C9A961] transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#C9A961]">Our Services</h3>
            <ul className="space-y-2">
              {['For Builders', 'For Homeowners', 'Referral Program', 'Installation', 'Support'].map((service) => (
                <li key={service}>
                  <span className="text-gray-400 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#C9A961]">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone className="h-4 w-4 text-[#C9A961] mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-4 w-4 text-[#C9A961] mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">info@brionest.com</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-4 w-4 text-[#C9A961] mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">Serving major cities across India</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Linkedin, href: '#' }
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-8 h-8 rounded-full bg-[#C9A961]/20 flex items-center justify-center hover:bg-[#C9A961] transition-colors"
                  >
                    <Icon className="h-4 w-4 text-[#C9A961] hover:text-white" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} BrioNest Solutions. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-[#C9A961] text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-[#C9A961] text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-[#C9A961] text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
