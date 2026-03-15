import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  Home as HomeIcon, 
  Lightbulb, 
  Zap, 
  Shield, 
  Smartphone, 
  Users, 
  Building2, 
  UserCheck, 
  TrendingUp,
  Wifi,
  ThermometerSun,
  Camera,
  Lock,
  Wind,
  ArrowRight,
  Check,
  Star,
  Phone,
  Mail,
  MapPin,
  Clock
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import ProductCatalogue from '../components/ProductCatalogue';
import RealExamples from '../components/RealExamples';
import BenefitsSection from '../components/BenefitsSection';
import PricingSection from '../components/PricingSection';
import ConsultationForm from '../components/ConsultationForm';
import Footer from '../components/Footer';

const Home = () => {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '';

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF9F0] to-[#FAF6F1]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-[#E8D5B5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <HomeIcon className="h-8 w-8 text-[#C9A961]" />
              <span className="text-2xl font-bold text-[#2C3E50]">BrioNest Solutions</span>
            </div>
            
            <div className="hidden md:flex space-x-6">
              {['services', 'products', 'examples', 'pricing', 'consultation'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`text-sm font-medium transition-colors hover:text-[#C9A961] ${
                    activeSection === item ? 'text-[#C9A961]' : 'text-[#2C3E50]'
                  }`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>

            <Button 
              onClick={() => scrollToSection('consultation')}
              className="bg-[#C9A961] hover:bg-[#B89851] text-white"
            >
              Book Consultation
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16">
        <HeroSection scrollToConsultation={() => scrollToSection('consultation')} />
        <ServicesSection />
        <ProductCatalogue />
        <RealExamples />
        <BenefitsSection />
        <PricingSection scrollToConsultation={() => scrollToSection('consultation')} />
        <ConsultationForm />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
