import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell, Users, Clock, Award, ChevronRight, Star, Phone, Mail, MapPin } from 'lucide-react';

const GymWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  const testimonials = [
    { name: "Ahmed Saeed", rating: 5, text: "Amazing trainers and equipment! I've achieved results I never thought possible." },
    { name: "Fatima Khan", rating: 5, text: "The community here is incredible. Everyone supports each other's fitness journey." },
    { name: "Hassan Ali", rating: 5, text: "Clean facilities, modern equipment, and flexible hours. Perfect for my busy schedule!" }
  ];

  const programs = [
    { title: "Strength Training", description: "Build muscle and power with our expert-guided strength programs", icon: "💪" },
    { title: "Cardio Blast", description: "High-energy cardiovascular workouts to boost your endurance", icon: "🏃" },
    { title: "Yoga & Flexibility", description: "Improve flexibility, balance, and mental wellness", icon: "🧘" },
    { title: "Group Classes", description: "Motivating group sessions for all fitness levels", icon: "👥" }
  ];

  const trainers = [
    { name: "Hamza Akhtar", specialty: "Strength & Conditioning", experience: "8 years", image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMzc0MTUxIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEyMCIgcj0iNDAiIGZpbGw9IiM2Mzc0OEEiLz4KPHBhdGggZD0iTTEwMCAyMDBDMTAwIDIwMCAxMjAgMTgwIDE1MCAxODBDMTgwIDE4MCAyMDAgMjAwIDIwMCAyMDBMMjAwIDI2MEgxMDBWMjAwWiIgZmlsbD0iIzYzNzQ4QSIvPgo8dGV4dCB4PSIxNTAiIHk9IjI4NSIgZm9udC1mYW1pbHk9InN5c3RlbS11aSIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzlDQTNCOSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SGFtemE8L3RleHQ+Cjwvc3ZnPg==" },
    { name: "Ayesha Malik", specialty: "Yoga & Wellness", experience: "6 years", image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjNDc0OTY0Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEyMCIgcj0iNDAiIGZpbGw9IiNGOTc5QjciLz4KPHBhdGggZD0iTTEwMCAyMDBDMTAwIDIwMCAxMjAgMTgwIDE1MCAxODBDMTgwIDE4MCAyMDAgMjAwIDIwMCAyMDBMMjAwIDI2MEgxMDBWMjAwWiIgZmlsbD0iI0Y5NzlCNyIvPgo8dGV4dCB4PSIxNTAiIHk9IjI4NSIgZm9udC1mYW1pbHk9InN5c3RlbS11aSIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzlDQTNCOSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+QXllc2hhPC90ZXh0Pgo8L3N2Zz4=" },
    { name: "Usman Sheikh", specialty: "HIIT & Cardio", experience: "5 years", image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMzY0MTQyIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEyMCIgcj0iNDAiIGZpbGw9IiNFQzk4NDQiLz4KPHBhdGggZD0iTTEwMCAyMDBDMTAwIDIwMCAxMjAgMTgwIDE1MCAxODBDMTgwIDE4MCAyMDAgMjAwIDIwMCAyMDBMMjAwIDI2MEgxMDBWMjAwWiIgZmlsbD0iI0VDOTg0NCIvPgo8dGV4dCB4PSIxNTAiIHk9IjI4NSIgZm9udC1mYW1pbHk9InN5c3RlbS11aSIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzlDQTNCOSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VXNtYW48L3RleHQ+Cjwvc3ZnPg==" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Dumbbell className="h-8 w-8 text-red-500" />
              <span className="font-bold text-xl">PowerGym</span>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button onClick={() => scrollToSection('home')} className="hover:text-red-400 transition-colors">Home</button>
                <button onClick={() => scrollToSection('programs')} className="hover:text-red-400 transition-colors">Programs</button>
                <button onClick={() => scrollToSection('trainers')} className="hover:text-red-400 transition-colors">Trainers</button>
                <button onClick={() => scrollToSection('pricing')} className="hover:text-red-400 transition-colors">Pricing</button>
                <button onClick={() => scrollToSection('contact')} className="hover:text-red-400 transition-colors">Contact</button>
              </div>
            </div>
            
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800 border-t border-gray-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block px-3 py-2 hover:text-red-400 transition-colors">Home</button>
              <button onClick={() => scrollToSection('programs')} className="block px-3 py-2 hover:text-red-400 transition-colors">Programs</button>
              <button onClick={() => scrollToSection('trainers')} className="block px-3 py-2 hover:text-red-400 transition-colors">Trainers</button>
              <button onClick={() => scrollToSection('pricing')} className="block px-3 py-2 hover:text-red-400 transition-colors">Pricing</button>
              <button onClick={() => scrollToSection('contact')} className="block px-3 py-2 hover:text-red-400 transition-colors">Contact</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-transparent z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop')"
          }}
        ></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Transform Your 
              <span className="text-red-500 block">Body & Mind</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Join thousands who've discovered their strongest selves at PowerGym. 
              State-of-the-art equipment, expert trainers, unlimited potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105">
                Start Your Journey
              </button>
              <button 
                onClick={() => scrollToSection('programs')}
                className="border border-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all"
              >
                Explore Programs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">5000+</div>
              <div className="text-gray-400">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">15+</div>
              <div className="text-gray-400">Expert Trainers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">24/7</div>
              <div className="text-gray-400">Access Hours</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">10</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-gray-900" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.programs ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Programs</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Choose from our diverse range of fitness programs designed to help you achieve your goals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, index) => (
              <div 
                key={index}
                className={`bg-gray-800 rounded-xl p-8 hover:bg-gray-700 transition-all duration-500 transform hover:scale-105 hover:shadow-xl ${isVisible.programs ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="text-4xl mb-4">{program.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{program.title}</h3>
                <p className="text-gray-400 mb-6">{program.description}</p>
                <button className="text-red-400 hover:text-red-300 font-semibold flex items-center gap-2 transition-colors">
                  Learn More <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-20 bg-gray-800" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.trainers ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Trainers</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Our certified professionals are here to guide you every step of the way
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <div 
                key={index}
                className={`bg-gray-900 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 ${isVisible.trainers ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="h-64 bg-gray-700 overflow-hidden">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{trainer.name}</h3>
                  <p className="text-red-400 mb-2">{trainer.specialty}</p>
                  <p className="text-gray-400">{trainer.experience} experience</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16">What Our Members Say</h2>
          
          <div className="relative">
            <div className="bg-gray-800 rounded-2xl p-8 md:p-12 transition-all duration-500 transform">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-xl md:text-2xl mb-6 text-gray-300 italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              <p className="text-lg font-semibold text-red-400">
                {testimonials[currentTestimonial].name}
              </p>
            </div>
            
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentTestimonial ? 'bg-red-500' : 'bg-gray-600'
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-800" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Membership Plans</h2>
            <p className="text-xl text-gray-400">Choose the plan that fits your lifestyle</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className={`bg-gray-900 rounded-xl p-8 hover:transform hover:scale-105 transition-all duration-500 ${isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-2xl font-bold mb-4">Basic</h3>
              <div className="text-4xl font-bold mb-6">Rs 2,999<span className="text-lg font-normal text-gray-400">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li>✓ Gym access during peak hours</li>
                <li>✓ Basic equipment usage</li>
                <li>✓ Locker room access</li>
                <li>✓ Mobile app access</li>
              </ul>
              <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-semibold transition-colors">
                Choose Basic
              </button>
            </div>

            <div className={`bg-red-500 rounded-xl p-8 transform scale-105 shadow-xl transition-all duration-500 ${isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
              <div className="bg-white text-red-500 text-sm font-bold px-3 py-1 rounded-full mb-4 inline-block">
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-4">Premium</h3>
              <div className="text-4xl font-bold mb-6">Rs 5,999<span className="text-lg font-normal text-red-200">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li>✓ 24/7 gym access</li>
                <li>✓ All equipment & classes</li>
                <li>✓ Personal trainer sessions</li>
                <li>✓ Nutrition counseling</li>
                <li>✓ Guest passes (2/month)</li>
              </ul>
              <button className="w-full bg-white text-red-500 hover:bg-gray-100 py-3 rounded-lg font-semibold transition-colors">
                Choose Premium
              </button>
            </div>

            <div className={`bg-gray-900 rounded-xl p-8 hover:transform hover:scale-105 transition-all duration-500 ${isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>
              <h3 className="text-2xl font-bold mb-4">Elite</h3>
              <div className="text-4xl font-bold mb-6">Rs 9,999<span className="text-lg font-normal text-gray-400">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li>✓ Everything in Premium</li>
                <li>✓ Unlimited personal training</li>
                <li>✓ VIP locker room</li>
                <li>✓ Massage therapy</li>
                <li>✓ Unlimited guest passes</li>
              </ul>
              <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-semibold transition-colors">
                Choose Elite
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
            <p className="text-xl text-gray-400">Ready to start your fitness journey? Contact us today!</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className={`transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Phone className="h-6 w-6 text-red-500" />
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-gray-400">+92 21 3456 7890</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="h-6 w-6 text-red-500" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-gray-400">info@powergym.pk</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="h-6 w-6 text-red-500" />
                  <div>
                    <div className="font-semibold">Address</div>
                    <div className="text-gray-400">Block 13-D, Gulshan-e-Iqbal<br />Karachi, Sindh 75300</div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4">Hours</h4>
                <div className="space-y-2 text-gray-400">
                  <div>Monday - Friday: 5:00 AM - 11:00 PM</div>
                  <div>Saturday - Sunday: 6:00 AM - 10:00 PM</div>
                  <div className="text-sm text-red-400">Closed on public holidays</div>
                </div>
              </div>
            </div>

            <div className={`transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="space-y-6">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="tel" 
                    placeholder="Your Phone" 
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Your Message" 
                    rows="5"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors resize-none"
                  ></textarea>
                </div>
                <button className="w-full bg-red-500 hover:bg-red-600 py-3 rounded-lg font-semibold transition-colors transform hover:scale-105">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Dumbbell className="h-8 w-8 text-red-500" />
                <span className="font-bold text-xl">PowerGym</span>
              </div>
              <p className="text-gray-400 mb-4">
                Transform your body and mind with our world-class fitness facility and expert trainers.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('programs')} className="block text-gray-400 hover:text-white transition-colors">Programs</button>
                <button onClick={() => scrollToSection('trainers')} className="block text-gray-400 hover:text-white transition-colors">Trainers</button>
                <button onClick={() => scrollToSection('pricing')} className="block text-gray-400 hover:text-white transition-colors">Pricing</button>
                <button onClick={() => scrollToSection('contact')} className="block text-gray-400 hover:text-white transition-colors">Contact</button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Programs</h4>
              <div className="space-y-2 text-gray-400">
                <div>Strength Training</div>
                <div>Cardio Classes</div>
                <div>Yoga & Wellness</div>
                <div>Personal Training</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <button className="text-gray-400 hover:text-white transition-colors">Facebook</button>
                <button className="text-gray-400 hover:text-white transition-colors">Instagram</button>
                <button className="text-gray-400 hover:text-white transition-colors">Twitter</button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 PowerGym Pakistan. All rights reserved. Built for fitness enthusiasts in Pakistan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GymWebsite;