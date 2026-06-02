'use client';

import { motion } from 'framer-motion';
import SteamEffect from './SteamEffect';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 z-10" />
        {/* Placeholder for video - replace with actual video URL */}
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1561651823-34feb02250e4?w=1920&q=80')`,
          }}
        />
        {/* Alternative: Use video element when you have the actual video
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        */}
      </div>

      {/* Steam Effect Canvas */}
      <SteamEffect />

      {/* Hero Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        {/* Brand Logo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <span className="text-6xl md:text-8xl font-serif font-bold text-gold-gradient tracking-wider drop-shadow-2xl">
            SULTAN
          </span>
          <span className="block text-4xl md:text-6xl font-serif font-bold text-white mt-2 tracking-[0.3em]">
            DÖNER
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-gray-300 mb-4 font-light tracking-wide"
        >
          Lezzetin Altın Standardı
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base md:text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Geleneksel lezzetleri modern sunumla buluşturan eşsiz bir gastronomi deneyimi. 
          Taze malzemeler, özel soslar ve ustalıkla hazırlanmış dönerlerimizle tanışın.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.a
            href="#menu"
            className="btn-gold text-lg px-8 py-4 min-w-[200px]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Menüyü Keşfet
          </motion.a>
          <motion.a
            href="#order"
            className="btn-orange text-lg px-8 py-4 min-w-[200px]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Hemen Sipariş Ver
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-[#D4AF37] rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-[#D4AF37] rounded-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-20" />
    </section>
  );
}