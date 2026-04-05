'use client';
import { motion } from 'framer-motion';
import { CheckCircle, Users, Zap, Globe } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  const values = [
    {
      icon: <CheckCircle className="text-[#eb3223]" size={32} />,
      title: 'Quality',
      description: 'Only 100% original products from authorized dealers',
    },
    {
      icon: <Users className="text-[#eb3223]" size={32} />,
      title: 'Customer First',
      description: 'Dedicated support team available 24/7 for you',
    },
    {
      icon: <Zap className="text-[#eb3223]" size={32} />,
      title: 'Fast Service',
      description: 'Quick processing and delivery within 3-5 business days',
    },
    {
      icon: <Globe className="text-[#eb3223]" size={32} />,
      title: 'Wide Selection',
      description: 'Curated collection of premium tech accessories',
    },
  ];

  return (
    <main className="bg-[#eef2f3] text-[#1d1e26]">
      {/* Hero Section - Fixed Image + Better Overlay */}
      <section className="h-[40vh] sm:h-[45vh] md:h-[50vh] flex items-center justify-center px-3 sm:px-4 py-12 sm:py-16 md:py-20 relative overflow-hidden">
  <div className="absolute inset-0 z-0">
    <Image
      src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1920&h=1080&fit=crop"
      alt="Tech accessories"
      fill
      className="object-cover"
      priority
    />
    
    <div className="absolute inset-0 bg-gradient-to-br from-[#1d1e26]/60 via-[#1d1e26]/40 to-[#eb3223]/20" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#eef2f3]/30 via-transparent to-transparent" />
  </div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="max-w-4xl mx-auto text-center relative z-10"
  >
    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 sm:mb-5 md:mb-6 tracking-tight text-white drop-shadow-lg">
      About <span className="text-[#ff4d4d]">3M Store</span>
    </h1>
    <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md px-2 sm:px-0">
      Your trusted partner for premium smart tech accessories since 2023
    </p>
  </motion.div>
</section>

      {/* Story Section */}
      <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-4 sm:mb-6 md:mb-8 text-[#1d1e26]">
                Our Story
              </h2>
              <div className="space-y-4 sm:space-y-5 md:space-y-6 text-sm sm:text-base md:text-lg text-[#4b4f52] leading-relaxed">
                <p>
                  3M Store was founded with a simple vision: to bring premium tech accessories to every customer at the best prices. We believe that quality tech should be accessible to everyone.
                </p>
                <p>
                  Starting from a small warehouse in Faisalabad, we've grown to serve thousands of happy customers across Pakistan. Our commitment to authenticity and customer satisfaction has made us one of the most trusted names in tech accessories.
                </p>
                <p>
                  Every product we sell goes through rigorous quality checks to ensure you receive only the best. We partner with authorized distributors and ensure complete transparency in our supply chain.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative h-48 sm:h-64 md:h-80 lg:h-96 rounded-xl sm:rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1651471193910-0536e26d0c48?q=80&w=779&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Tech warehouse"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-4 max-w-7xl mx-auto bg-[#eef2f3]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-[#eef2f3] hover:border-[#eb3223]/30 transition-all group shadow-sm"
          >
            <div className="relative h-32 sm:h-40 md:h-48 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1521316730702-829a8e30dfd0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Our Mission"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5 sm:p-6 md:p-8 lg:p-10">
              <div className="w-8 sm:w-10 md:w-12 h-1 sm:h-1.5 bg-[#eb3223] rounded-full mb-4 sm:mb-5 md:mb-6 group-hover:w-12 sm:group-hover:w-14 md:group-hover:w-16 transition-all" />
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6 text-[#1d1e26]">Our Mission</h3>
              <p className="text-[#4b4f52] leading-relaxed text-xs sm:text-sm md:text-base lg:text-[17px]">
                To provide authentic, high-quality smart tech accessories at competitive prices, with exceptional customer service and fast delivery. We aim to be your one-stop destination for all your tech accessory needs.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-[#eef2f3] hover:border-[#eb3223]/30 transition-all group shadow-sm"
          >
            <div className="relative h-32 sm:h-40 md:h-48 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1455849318743-b2233052fcff?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Our Vision"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5 sm:p-6 md:p-8 lg:p-10">
              <div className="w-8 sm:w-10 md:w-12 h-1 sm:h-1.5 bg-[#eb3223] rounded-full mb-4 sm:mb-5 md:mb-6 group-hover:w-12 sm:group-hover:w-14 md:group-hover:w-16 transition-all" />
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6 text-[#1d1e26]">Our Vision</h3>
              <p className="text-[#4b4f52] leading-relaxed text-xs sm:text-sm md:text-base lg:text-[17px]">
                To become the most trusted and preferred platform for premium tech accessories in India, known for our unwavering commitment to quality, authenticity, and customer satisfaction.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-center mb-8 sm:mb-12 md:mb-16 text-[#1d1e26]"
          >
            Our Core Values
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#eef2f3] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border border-[#eef2f3] text-center hover:shadow-xl hover:border-[#eb3223]/30 transition-all duration-300 group"
              >
                <div className="flex justify-center mb-4 sm:mb-5 md:mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#1d1e26] mb-2 sm:mb-3">{value.title}</h3>
                <p className="text-[#4b4f52] text-xs sm:text-sm md:text-[15px] leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-4 max-w-4xl mx-auto bg-[#eef2f3]">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-center mb-8 sm:mb-12 md:mb-16 text-[#1d1e26]">
            Why Choose <span className="text-[#eb3223]">3M Store</span>?
          </h2>
          <div className="space-y-6 sm:space-y-8 md:space-y-10">
            {[
              {
                title: 'Authenticity Guaranteed',
                description: 'All our products are 100% original with proper warranty from manufacturers',
              },
              {
                title: 'Competitive Pricing',
                description: 'We source directly from authorized distributors to offer the best prices',
              },
              {
                title: 'Fast & Reliable Delivery',
                description: 'Your orders are processed quickly and delivered within 3-5 business days',
              },
              {
                title: 'Excellent Support',
                description: 'Our customer support team is available to help with any queries or issues',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 sm:gap-5 md:gap-6 group"
              >
                <div className="flex-shrink-0 w-1 sm:w-1.5 bg-gradient-to-b from-[#eb3223] to-[#b82625] rounded-full mt-1.5 sm:mt-2 group-hover:h-8 sm:group-hover:h-10 md:group-hover:h-12 transition-all" />
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-[#1d1e26] mb-1.5 sm:mb-2 group-hover:text-[#eb3223] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[#4b4f52] text-xs sm:text-sm md:text-base leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}