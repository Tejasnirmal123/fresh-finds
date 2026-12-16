import React, { useState } from 'react';
import { sendContactMessage } from '../services/api';

const ADDRESS = 'Shivraj Nagar, Pimple Saudagar, Pimpri Chinchwad';
const MAP_QUERY = encodeURIComponent(ADDRESS);
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`;
const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

const EMPTY_FORM = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // { type: 'success' | 'error', text }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setResult(null);
    try {
      const response = await sendContactMessage(formData);
      setResult({ type: 'success', text: response.message });
      setFormData(EMPTY_FORM);
    } catch (error) {
      setResult({ type: 'error', text: error.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-10 md:py-14 overflow-hidden">
        {/* Background with subtle pattern */}
        <div className="absolute inset-0 bg-fresh-green-50">
          <div 
            className="absolute inset-0 bg-fresh-green-100 opacity-30" 
            style={{ 
              clipPath: 'circle(60% at 50% 50%)',
            }}
          ></div>
        </div>
        
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          {/* Breadcrumb */}
          <nav className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-fresh-green-600 transition-colors">Home</a></li>
              <li>/</li>
              <li className="text-gray-900 font-medium">Contact</li>
            </ol>
          </nav>

          {/* Page Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-3">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-600">
            Have questions about our produce? We're here to help you grow healthy.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    placeholder="Your full name"
                    maxLength={100}
                    required
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fresh-green-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    placeholder="you@example.com"
                    maxLength={255}
                    required
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fresh-green-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number <span className="text-gray-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    placeholder="+91 98765 43210"
                    maxLength={20}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fresh-green-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    maxLength={5000}
                    required
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows="6"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fresh-green-600 resize-none"
                  ></textarea>
                </div>

                {result && (
                  <p
                    role={result.type === 'error' ? 'alert' : 'status'}
                    className={`px-4 py-3 rounded-lg text-sm ${
                      result.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-fresh-green-50 text-fresh-green-700'
                    }`}
                  >
                    {result.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="disabled:opacity-60 disabled:cursor-not-allowed bg-fresh-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-fresh-green-700 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Right Column - Contact Information */}
            <div className="space-y-6">
              {/* Our Address */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-fresh-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-fresh-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Our Address</h3>
                    <p className="text-gray-600">{ADDRESS}</p>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-fresh-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-fresh-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Contact</h3>
                    <a href="tel:+918600848824" className="block text-gray-600 hover:text-fresh-green-700 mb-1">
                      +91 8600848824
                    </a>
                    <a href="mailto:rohitnirmal.nirmal1@gmail.com" className="break-all text-sm sm:text-base text-fresh-green-600 hover:text-fresh-green-700">
                      rohitnirmal.nirmal1@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-white rounded-xl overflow-hidden shadow-md">
                <iframe
                  title="Map showing our address"
                  src={MAP_EMBED_URL}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
                <div className="p-4">
                  <a
                    href={MAP_LINK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fresh-green-600 font-semibold hover:text-fresh-green-700 transition-colors inline-flex items-center gap-1"
                  >
                    View on Google Maps
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-gray-100 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🤔</div>
              <p className="text-gray-700">
                Looking for quick answers? Check out our frequently asked questions before sending a message.
              </p>
            </div>
            <button className="bg-fresh-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-fresh-green-700 transition-colors whitespace-nowrap">
              Visit FAQ Page
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

