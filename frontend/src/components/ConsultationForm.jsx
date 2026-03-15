import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar, Phone, Mail, User, MessageSquare, Building2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ConsultationForm = ({ userType }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    customerType: userType,
    propertyType: '',
    preferredDate: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update customerType when userType changes
  React.useEffect(() => {
    setFormData(prev => ({ ...prev, customerType: userType }));
  }, [userType]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const API_URL = process.env.REACT_APP_BACKEND_URL;
      const response = await fetch(`${API_URL}/api/consultation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to submit consultation');
      }

      const result = await response.json();
      
      toast({
        title: "Consultation Booked! 🎉",
        description: "We'll contact you within 24 hours to confirm your appointment.",
        duration: 5000,
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        customerType: userType,
        propertyType: '',
        preferredDate: '',
        message: ''
      });
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again or contact us directly.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="consultation" className="py-12 sm:py-20 bg-gradient-to-b from-[#FFF9F0] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
            Book Your Free Consultation
          </h2>
          <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            One visit. Zero pressure. Complete clarity on transforming your home into a smart home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-start">
          {/* Form */}
          <Card className="border-2 border-[#E8D5B5] bg-white shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-[#2C3E50]">Schedule Your Visit</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Fill in your details and we'll get back to you within 24 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#2C3E50]">
                    <User className="h-4 w-4 inline mr-2" />
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="border-[#E8D5B5] focus:border-[#C9A961]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#2C3E50]">
                    <Mail className="h-4 w-4 inline mr-2" />
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="border-[#E8D5B5] focus:border-[#C9A961]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#2C3E50]">
                    <Phone className="h-4 w-4 inline mr-2" />
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                    className="border-[#E8D5B5] focus:border-[#C9A961]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customerType" className="text-[#2C3E50]">
                    I am a *
                  </Label>
                  <Select 
                    value={formData.customerType}
                    onValueChange={(value) => handleSelectChange('customerType', value)}
                    required
                  >
                    <SelectTrigger className="border-[#E8D5B5] focus:border-[#C9A961]">
                      <SelectValue placeholder="Select customer type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="homeowner">Homeowner</SelectItem>
                      <SelectItem value="builder">Builder/Developer</SelectItem>
                      <SelectItem value="referral">Referral Partner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="propertyType" className="text-[#2C3E50]">
                    <Building2 className="h-4 w-4 inline mr-2" />
                    Property Type
                  </Label>
                  <Select 
                    value={formData.propertyType}
                    onValueChange={(value) => handleSelectChange('propertyType', value)}
                  >
                    <SelectTrigger className="border-[#E8D5B5] focus:border-[#C9A961]">
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="villa">Independent Villa</SelectItem>
                      <SelectItem value="builder-project">Builder Project</SelectItem>
                      <SelectItem value="office">Office Space</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredDate" className="text-[#2C3E50]">
                    <Calendar className="h-4 w-4 inline mr-2" />
                    Preferred Date
                  </Label>
                  <Input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="border-[#E8D5B5] focus:border-[#C9A961]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[#2C3E50]">
                    <MessageSquare className="h-4 w-4 inline mr-2" />
                    Additional Details
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requirements..."
                    rows={4}
                    className="border-[#E8D5B5] focus:border-[#C9A961]"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-[#C9A961] hover:bg-[#B89851] text-white text-base sm:text-lg py-5 sm:py-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Booking...' : 'Book Free Consultation'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="space-y-4 sm:space-y-6">
            <Card className="border-2 border-[#E8D5B5] bg-gradient-to-br from-[#C9A961]/10 to-[#F4E4C1]/20">
              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-[#2C3E50] mb-4">What to Expect</h3>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    'Free home assessment by our experts',
                    'Customized smart home plan for your needs',
                    'Transparent pricing with no hidden costs',
                    'Live demonstration of products',
                    'Answer all your questions',
                    'No obligation to purchase'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#C9A961] flex items-center justify-center mr-2 sm:mr-3 mt-0.5 flex-shrink-0">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white"></div>
                      </div>
                      <span className="text-sm sm:text-base text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#E8D5B5] bg-gradient-to-br from-[#5B7C99]/10 to-[#4A6B84]/10">
              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-[#2C3E50] mb-4">Contact Us</h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-[#5B7C99] mr-2 sm:mr-3 mt-1" />
                    <div>
                      <div className="font-semibold text-sm sm:text-base text-[#2C3E50]">Phone</div>
                      <div className="text-sm sm:text-base text-gray-700">+91 98765 43210</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-[#5B7C99] mr-2 sm:mr-3 mt-1" />
                    <div>
                      <div className="font-semibold text-sm sm:text-base text-[#2C3E50]">Email</div>
                      <div className="text-sm sm:text-base text-gray-700">info@brionest.com</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Building2 className="h-4 w-4 sm:h-5 sm:w-5 text-[#5B7C99] mr-2 sm:mr-3 mt-1" />
                    <div>
                      <div className="font-semibold text-sm sm:text-base text-[#2C3E50]">Office</div>
                      <div className="text-sm sm:text-base text-gray-700">Available across major Indian cities</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationForm;
