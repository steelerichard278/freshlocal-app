import React, { useState } from 'react';
import { Check, ArrowRight, Star, Leaf, Users, TrendingUp, Mail, Heart } from 'lucide-react';

export default function FreshLocalLanding() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [userType, setUserType] = useState('both');

  const handleSubmit = (e, type) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setUserType(type);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="w-full bg-white text-gray-900 overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Playfair+Display:wght@700;800&display=swap');
        
        * { 
          font-family: 'Sora', sans-serif;
          scroll-behavior: smooth;
        }
        
        .display-font { 
          font-family: 'Playfair Display', serif;
        }

        /* Animated gradient background */
        .hero-gradient {
          background: linear-gradient(135deg, #fef3c7 0%, #fecaca 50%, #e0e7ff 100%);
          animation: gradientShift 6s ease infinite;
          background-size: 200% 200%;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* Floating elements */
        .float-slow {
          animation: float 4s ease-in-out infinite;
        }

        .float-medium {
          animation: float 3.5s ease-in-out infinite;
          animation-delay: 0.5s;
        }

        .float-fast {
          animation: float 3s ease-in-out infinite;
          animation-delay: 1s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        /* Scroll reveal animations */
        .scroll-reveal {
          opacity: 0;
          transform: translateY(40px);
          animation: revealOnScroll 0.8s ease forwards;
        }

        @keyframes revealOnScroll {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Staggered list items */
        .feature-item {
          animation: revealOnScroll 0.8s ease forwards;
          opacity: 0;
        }

        .feature-item:nth-child(1) { animation-delay: 0.1s; }
        .feature-item:nth-child(2) { animation-delay: 0.2s; }
        .feature-item:nth-child(3) { animation-delay: 0.3s; }
        .feature-item:nth-child(4) { animation-delay: 0.4s; }
        .feature-item:nth-child(5) { animation-delay: 0.5s; }
        .feature-item:nth-child(6) { animation-delay: 0.6s; }

        /* Button hover effects */
        .btn-primary {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .btn-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.2);
          transition: left 0.3s ease;
        }

        .btn-primary:hover::before {
          left: 100%;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(92, 184, 92, 0.3);
        }

        .btn-secondary {
          transition: all 0.3s ease;
        }

        .btn-secondary:hover {
          transform: translateY(-2px);
          background-color: #f3f4f6;
        }

        /* Input focus effect */
        .input-field {
          transition: all 0.3s ease;
          border: 2px solid #e5e7eb;
        }

        .input-field:focus {
          outline: none;
          border-color: #5cb85c;
          box-shadow: 0 0 0 3px rgba(92, 184, 92, 0.1);
        }

        /* Card hover effect */
        .feature-card {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .feature-card:hover {
          transform: translateY(-8px);
        }

        /* Testimonial carousel */
        .testimonial-item {
          transition: opacity 0.3s ease;
        }

        /* Success message animation */
        @keyframes successPop {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .success-message {
          animation: successPop 0.3s ease;
        }

        /* Counter animation */
        @keyframes countUp {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .counter {
          animation: countUp 0.6s ease;
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌱</span>
            <span className="text-xl font-bold display-font">FreshLocal</span>
          </div>
          <a href="#presale" className="text-sm font-semibold text-green-600 hover:text-green-700">
            Join Presale →
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-gradient pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-20 left-10 text-6xl float-slow opacity-20">🥕</div>
        <div className="absolute top-40 right-20 text-5xl float-medium opacity-20">🍅</div>
        <div className="absolute bottom-20 left-1/3 text-7xl float-fast opacity-15">🌾</div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-6 inline-block">
            <span className="text-sm font-semibold text-green-600 bg-green-100 px-4 py-2 rounded-full">
              ✨ Coming Soon
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold display-font text-gray-900 mb-6 leading-tight">
            Farm-to-Table,
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600"> Direct to You</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
            Support local farmers. Get fresh, organic produce. Build community. All from your phone.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={(e) => document.getElementById('presale-customers').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl text-lg flex items-center justify-center gap-2 shadow-lg"
            >
              I Want to Buy <ArrowRight size={20} />
            </button>
            <button
              onClick={(e) => document.getElementById('presale-vendors').scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary px-8 py-4 bg-gray-100 text-gray-900 font-bold rounded-xl text-lg hover:bg-gray-200 flex items-center justify-center gap-2"
            >
              I'm a Farmer <ArrowRight size={20} />
            </button>
          </div>

          {/* Social proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-2xl">👥</span>
              <span className="counter"><strong>500+</strong> early supporters</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏪</span>
              <span className="counter"><strong>50+</strong> local farms</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span className="counter"><strong>4.8</strong> avg rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold display-font text-gray-900 mb-6">
                The Problem
              </h2>
              <ul className="space-y-4">
                {[
                  "Grocery stores mark up local produce 40-60%",
                  "Farmers struggle to reach customers directly",
                  "You don't know where your food comes from",
                  "Small farms can't compete with big agriculture",
                  "Quality degrades in long supply chains"
                ].map((item, i) => (
                  <li key={i} className="feature-item flex gap-3 text-gray-700">
                    <span className="text-red-500 text-xl">✕</span>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center">
              <div className="text-8xl mb-6">😕</div>
              <p className="text-gray-600 text-lg">
                The current system doesn't work for farmers or customers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center">
              <div className="text-8xl mb-6">🤝</div>
              <p className="text-gray-600 text-lg">
                FreshLocal creates a direct connection between farms and families
              </p>
            </div>
            <div>
              <h2 className="text-4xl font-bold display-font text-gray-900 mb-6">
                The Solution
              </h2>
              <ul className="space-y-4">
                {[
                  "Direct farm-to-table eliminates middlemen",
                  "Farmers earn 60-80% more per sale",
                  "You pay less and get fresher produce",
                  "Every purchase supports real families",
                  "Know exactly where your food grows"
                ].map((item, i) => (
                  <li key={i} className="feature-item flex gap-3 text-gray-700">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold display-font text-gray-900 text-center mb-16">
            How FreshLocal Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Browse Local Farms",
                desc: "Explore vendors in your area with full transparency on ratings, products, and origin stories"
              },
              {
                step: "2",
                title: "Shop & Order",
                desc: "Pick your favorites, add to cart, and checkout in minutes with flexible pickup options"
              },
              {
                step: "3",
                title: "Support Local",
                desc: "Collect your fresh produce and connect directly with the farmers who grew it"
              }
            ].map((item, i) => (
              <div key={i} className="feature-card bg-white p-8 rounded-2xl border-2 border-gray-200 shadow-sm hover:shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold display-font mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-lg">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold display-font text-gray-900 text-center mb-16">
            Why Farmers & Customers Love Us
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: "100% Fresh",
                desc: "Farm-fresh produce picked today, not weeks ago"
              },
              {
                icon: TrendingUp,
                title: "Fair Prices",
                desc: "Farmers earn more. You pay less. Everyone wins."
              },
              {
                icon: Users,
                title: "Real Community",
                desc: "Meet your neighbors and the people who feed your family"
              },
              {
                icon: Check,
                title: "Fully Transparent",
                desc: "Know exactly where every item comes from"
              },
              {
                icon: Heart,
                title: "Sustainable",
                desc: "Support local, organic, and eco-friendly farming"
              },
              {
                icon: Star,
                title: "Rated & Reviewed",
                desc: "Real customer reviews build trust and quality"
              }
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="feature-item bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Presale Section */}
      <section id="presale-customers" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-emerald-50 to-green-100">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-green-700 bg-green-200 px-4 py-2 rounded-full inline-block mb-4">
              FOR CUSTOMERS
            </span>
            <h2 className="text-4xl font-bold display-font text-gray-900 mb-4">
              Join Early & Save 15%
            </h2>
            <p className="text-xl text-gray-700">
              Be the first to access FreshLocal when we launch in your area. Plus, get a 15% discount on your first 3 orders.
            </p>
          </div>

          {submitted && userType === 'both' ? (
            <div className="success-message bg-white rounded-2xl p-8 text-center border-2 border-green-500 shadow-lg">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">You're on the List!</h3>
              <p className="text-gray-700 mb-4">
                Check your email for updates and your exclusive 15% discount code.
              </p>
              <p className="text-sm text-gray-600">
                We'll launch in your area soon. Thank you for supporting local farmers!
              </p>
            </div>
          ) : (
            <form onSubmit={(e) => handleSubmit(e, 'customer')} className="bg-white rounded-2xl p-8 shadow-xl border-2 border-gray-200">
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field w-full px-4 py-3 rounded-xl text-lg"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  What interests you most?
                </label>
                <div className="space-y-3">
                  {['Fresh organic produce', 'Supporting local farmers', 'Community building', 'Better prices'].map((option, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-green-600" defaultChecked={i === 0} />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl text-lg"
              >
                Save My Spot (15% Off)
              </button>

              <p className="text-sm text-gray-600 text-center mt-4">
                No spam. Just launch updates and your exclusive code.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Vendor Presale Section */}
      <section id="presale-vendors" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-orange-700 bg-orange-200 px-4 py-2 rounded-full inline-block mb-4">
              FOR FARMERS & VENDORS
            </span>
            <h2 className="text-4xl font-bold display-font text-gray-900 mb-4">
              Sell Direct. Earn More.
            </h2>
            <p className="text-xl text-gray-700">
              List your products for free during our presale phase. Get access before competitors and build your customer base.
            </p>
          </div>

          {submitted && userType === 'vendor' ? (
            <div className="success-message bg-white rounded-2xl p-8 text-center border-2 border-orange-500 shadow-lg">
              <div className="text-5xl mb-4">🌾</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Welcome, Farmer!</h3>
              <p className="text-gray-700 mb-4">
                We'll be in touch with next steps and exclusive vendor benefits.
              </p>
              <p className="text-sm text-gray-600">
                Early vendors get featured placement and tools at no cost during presale.
              </p>
            </div>
          ) : (
            <form onSubmit={(e) => handleSubmit(e, 'vendor')} className="bg-white rounded-2xl p-8 shadow-xl border-2 border-gray-200">
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Farm/Business Name
                </label>
                <input
                  type="text"
                  placeholder="Your farm name"
                  className="input-field w-full px-4 py-3 rounded-xl text-lg"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@yourfarm.com"
                  className="input-field w-full px-4 py-3 rounded-xl text-lg"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  What do you grow/sell?
                </label>
                <textarea
                  placeholder="Tomatoes, herbs, honey, etc."
                  className="input-field w-full px-4 py-3 rounded-xl text-lg h-24"
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold rounded-xl text-lg"
              >
                Get Early Access
              </button>

              <p className="text-sm text-gray-600 text-center mt-4">
                Free during presale. No listing fees. Ever.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold display-font text-gray-900 text-center mb-16">
            Early Adopter Love
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Home Cook",
                text: "The produce quality is unbelievable. I can actually taste the difference. Plus, I love knowing exactly which farm it came from.",
                avatar: "👩‍🍳"
              },
              {
                name: "Marcus Rodriguez",
                role: "Farmer",
                text: "Finally! A way to reach customers directly without farming companies taking 50% of my revenue. This changes everything.",
                avatar: "👨‍🌾"
              },
              {
                name: "Amy Patterson",
                role: "Mom of 3",
                text: "My kids are excited about eating vegetables now because they met the farmer who grew them. FreshLocal is magic.",
                avatar: "👩‍👧‍👦"
              }
            ].map((item, i) => (
              <div key={i} className="feature-card bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border-2 border-gray-200">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{item.avatar}</span>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{item.text}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold display-font text-gray-900 text-center mb-16">
            Frequently Asked
          </h2>

          <div className="space-y-6">
            {[
              {
                q: "When does FreshLocal launch?",
                a: "We're targeting Q3 2026. Early supporters will get first access in their area. Check your email for launch updates!"
              },
              {
                q: "Is there a membership fee?",
                a: "No membership fees ever. Customers pay per order, vendors get 80% of sale proceeds. We make money from a small platform fee."
              },
              {
                q: "What about delivery?",
                a: "We start with pickup options at local farm partner locations. As we grow, we'll add delivery based on customer demand."
              },
              {
                q: "How do you ensure farm quality?",
                a: "Every vendor is verified and rated by customers. We feature detailed farm profiles with certifications and customer reviews."
              },
              {
                q: "Can I pre-order items?",
                a: "Yes! Farmers can set stock levels and let customers know what's available. Pre-orders help them plan harvests better."
              }
            ].map((item, i) => (
              <details key={i} className="group bg-white p-6 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-green-300 transition-all">
                <summary className="font-bold text-lg text-gray-900 flex items-center justify-between">
                  {item.q}
                  <span className="text-2xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-gray-700 mt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-600 via-emerald-600 to-green-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold display-font text-white mb-6">
            The Future of Food is Here
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands who are choosing fresh, local, and fair. Get early access and your exclusive discount.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={(e) => document.getElementById('presale-customers').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-4 bg-white text-green-600 font-bold rounded-xl text-lg"
            >
              I'm a Customer
            </button>
            <button
              onClick={(e) => document.getElementById('presale-vendors').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-4 bg-green-700 text-white font-bold rounded-xl text-lg border-2 border-white"
            >
              I'm a Farmer
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🌱</span>
                <span className="font-bold display-font text-lg">FreshLocal</span>
              </div>
              <p className="text-gray-400">Farm-to-table, direct to you.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 FreshLocal. All rights reserved. Growing local farms, one order at a time.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
