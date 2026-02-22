import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import PricingCard from '../components/PricingCard';
import FAQItem from '../components/FAQItem';
import { pricingData } from '../data/pricing';
import { faqData } from '../data/faq';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Stable Internet<br />Without the Drama
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Experience reliable, fast internet at affordable prices. No hidden fees, no speed throttling.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" onClick={() => navigate('/login')}>
            Buy Package
          </Button>
          <Button variant="secondary" size="lg" onClick={() => document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' })}>
            View Plans
          </Button>
        </div>
      </section>

      {/* Problem Section */}
      <section className="container mx-auto px-4 py-16 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Tired of These Problems?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center p-6">
            <div className="text-5xl mb-4">🐌</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Slow Internet at Night?</h3>
            <p className="text-gray-600">Peak hours shouldn't mean slow speeds. Get consistent performance 24/7.</p>
          </div>
          <div className="text-center p-6">
            <div className="text-5xl mb-4">💸</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Expensive & Unstable?</h3>
            <p className="text-gray-600">Why pay more for unreliable service? Get stable connection at fair prices.</p>
          </div>
          <div className="text-center p-6">
            <div className="text-5xl mb-4">📡</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Bandwidth Sharing Issues?</h3>
            <p className="text-gray-600">Your connection shouldn't suffer because of others. Get dedicated bandwidth.</p>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Why Choose KrakenPot.net?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Stable & Low Latency</h3>
            <p className="text-gray-600 text-sm">Consistent speeds for gaming, streaming, and work.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Affordable Pricing</h3>
            <p className="text-gray-600 text-sm">Flexible plans that fit your budget and needs.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Easy Payment</h3>
            <p className="text-gray-600 text-sm">QRIS, bank transfer, and instant activation.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Fast Support</h3>
            <p className="text-gray-600 text-sm">Quick response via WhatsApp when you need help.</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-16 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h2>
          <p className="text-lg text-gray-600">
            Flexible pricing for every need. Monthly plans offer the best value!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingData.map(plan => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center bg-gradient-to-r from-primary-400 to-primary-500 rounded-2xl my-16 mx-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Experience Reliable Internet?
        </h2>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
          Join hundreds of satisfied customers enjoying stable, fast internet without the hassle.
        </p>
        <Button 
          size="lg" 
          variant="secondary" 
          className="bg-white text-primary-400 hover:bg-gray-100"
          onClick={() => navigate('/login')}
        >
          Activate Now
        </Button>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqData.map(faq => (
            <FAQItem key={faq.id} faq={faq} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
