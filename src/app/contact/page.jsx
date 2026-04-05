'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import Image from 'next/image';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

  return (
    <main className="bg-[#eef2f3] text-[#1d1e26]">
      {/* Hero Section */}
     <section className="py-20 px-4 text-center bg-[#1d1e26] text-white relative overflow-hidden">
  <div className="absolute inset-0 z-0">
    <Image
      src="https://images.unsplash.com/photo-1528747045269-390fe33c19f2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      alt="Contact us"
      fill
      className="object-cover"   // Removed opacity-30
    />
    
    {/* Removed the dark gradient overlay completely */}
    {/* <div className="absolute inset-0 bg-gradient-to-b from-[#1d1e26]/80 to-[#1d1e26]" /> */}
  </div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="relative z-10"
  >
    <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
      Get in Touch
    </h1>
    <p className="text-xl text-[#b8b8c0]">
      We&apos;d love to hear from you. Send us a message!
    </p>
  </motion.div>
</section>

      {/* Content Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <h2 className="text-2xl font-bold text-[#1d1e26] mb-8">Contact Information</h2>

            <div className="space-y-8">
              {/* Email */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Mail className="text-[#eb3223]" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[#1d1e26] mb-1">Email</h3>
                  <a
                    href="munemnaqvi512@gmail.com"
                    className="text-[#4b4f52] hover:text-[#eb3223] transition-colors"
                  >
                    munemnaqvi512@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Phone className="text-[#eb3223]" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[#1d1e26] mb-1">Phone</h3>
                  <a
                    href="tel:+923245357046"
                    className="text-[#4b4f52] hover:text-[#eb3223] transition-colors"
                  >
                    +92 3245357046
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <MapPin className="text-[#eb3223]" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[#1d1e26] mb-1">Address</h3>
                  <p className="text-[#4b4f52]">
                    Faisalabad, Pakistan
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <MessageSquare className="text-[#eb3223]" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[#1d1e26] mb-1">WhatsApp</h3>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4b4f52] hover:text-[#eb3223] transition-colors"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="mt-8 pt-8 border-t border-[#e5e7eb]">
              <h3 className="font-bold text-[#1d1e26] mb-4">Business Hours</h3>
              <div className="space-y-2 text-sm text-[#4b4f52]">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl border border-[#e5e7eb] shadow-sm p-8">
              <h2 className="text-2xl font-bold text-[#1d1e26] mb-8">Send us a Message</h2>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 p-4 bg-[#eb3223]/10 border border-[#eb3223]/20 rounded-xl text-[#eb3223] text-sm font-medium"
                >
                  Thank you for your message! We&apos;ll get back to you soon.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 border border-[#d1d5db] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3 border border-[#d1d5db] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-[#d1d5db] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent resize-none transition-all"
                  />
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-70 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <Send size={18} />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-[#1d1e26] text-white">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-serif font-bold text-center mb-16"
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-6">
            {[
              {
                q: 'How long does delivery take?',
                a: 'We deliver within 3-5 business days to most locations in India. You can track your order status on your account page.',
              },
              {
                q: 'Are all products original?',
                a: 'Yes, 100% of our products are original and sourced from authorized distributors. Each product comes with manufacturer warranty.',
              },
              {
                q: 'What is your return policy?',
                a: 'We offer 7-day returns on unused products. Contact our support team to initiate a return.',
              },
              {
                q: 'Do you offer bulk orders?',
                a: 'Yes, we offer special pricing for bulk orders. Please contact our sales team at sales@3mstore.com for details.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#2a2b35] border border-[#4b4f52] rounded-2xl p-6 hover:border-[#eb3223]/30 transition-colors"
              >
                <h3 className="text-lg font-bold mb-2 text-white">{faq.q}</h3>
                <p className="text-[#b8b8c0]">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}