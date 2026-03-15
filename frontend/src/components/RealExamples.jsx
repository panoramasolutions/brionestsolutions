import React from 'react';
import { Card, CardContent } from './ui/card';

const RealExamples = () => {
  const examples = [
    {
      title: 'Morning Routine Automation',
      description: 'Meet the Sharma family. Every morning at 6:30 AM, their smart home wakes them gently with automated curtains opening and lights gradually brightening.',
      scenario: 'Mr. Sharma uses his phone to start the coffee maker from bed. The kids\' room lights turn on automatically, and the thermostat adjusts to a comfortable temperature.',
      image: 'https://images.unsplash.com/photo-1640622302099-f10b18de7b16?w=600&q=80',
      character: 'The Sharma Family',
      savings: '₹400/month on electricity',
      color: '#5B7C99'
    },
    {
      title: 'Security While Away',
      description: 'Mrs. Patel travels frequently for work. Her smart home keeps her family safe with real-time security alerts and automated lighting.',
      scenario: 'When motion is detected at the door, she receives instant notifications with video feed on her phone. She can unlock the door remotely for family members and monitor all rooms.',
      image: 'https://images.unsplash.com/photo-1640622304233-7335e936f11b?w=600&q=80',
      character: 'Mrs. Anjali Patel',
      savings: 'Peace of mind: Priceless',
      color: '#C9A961'
    },
    {
      title: 'Energy Optimization',
      description: 'The Mehta family reduced their electricity bill by 30% using smart scheduling and energy monitoring features.',
      scenario: 'Their ACs automatically adjust temperature based on occupancy. Fans turn off when rooms are empty. Heavy appliances run during off-peak hours automatically.',
      image: 'https://images.unsplash.com/photo-1758612897035-f75eb62f9f57?w=600&q=80',
      character: 'The Mehta Family',
      savings: '₹1,200/month saved',
      color: '#4A6B84'
    },
    {
      title: 'Elderly Care & Safety',
      description: 'Mr. and Mrs. Gupta live with their elderly parents. Smart sensors ensure their safety throughout the day.',
      scenario: 'Motion sensors in the bathroom alert if no movement is detected for too long. Gas leak detectors provide instant alerts. Medicine reminders are automated through voice assistants.',
      image: 'https://images.unsplash.com/photo-1640622302099-f10b18de7b16?w=600&q=80',
      character: 'The Gupta Family',
      savings: '24/7 safety monitoring',
      color: '#C9A961'
    }
  ];

  return (
    <section id="examples" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
            Real-Life Smart Home Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how families across India are transforming their homes with BrioNest Solutions
          </p>
        </div>

        <div className="space-y-16">
          {examples.map((example, index) => (
            <div 
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                  <img 
                    src={example.image}
                    alt={example.title}
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                  ></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                        style={{ backgroundColor: example.color }}
                      >
                        {example.character.charAt(0)}
                      </div>
                      <div>
                        <div className="text-white font-semibold">{example.character}</div>
                        <div className="text-[#F4E4C1] text-sm">{example.savings}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2">
                <Card className="border-2 border-[#E8D5B5] bg-gradient-to-br from-white to-[#FFF9F0]">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <div 
                        className="w-2 h-12 rounded-full mr-4"
                        style={{ backgroundColor: example.color }}
                      ></div>
                      <h3 className="text-2xl font-bold text-[#2C3E50]">{example.title}</h3>
                    </div>
                    
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                      {example.description}
                    </p>

                    <div 
                      className="p-6 rounded-xl mb-4"
                      style={{ backgroundColor: `${example.color}10` }}
                    >
                      <div className="text-sm font-semibold mb-2" style={{ color: example.color }}>
                        How It Works:
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {example.scenario}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {['Mobile Control', 'Energy Saving', 'Automated'].map((tag, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 rounded-full text-sm font-medium"
                          style={{ 
                            backgroundColor: `${example.color}20`,
                            color: example.color
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RealExamples;
