'use client';

import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#D4AF37]/20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="mb-6">
              <span className="text-3xl font-serif font-bold text-gold-gradient tracking-wider">
                SULTAN
              </span>
              <span className="text-3xl font-serif font-bold text-white ml-2">
                DÖNER
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              1985'ten beri İstanbul'un kalbinde, geleneksel lezzetleri 
              modern sunumla buluşturuyoruz. Her lokmada kalite ve ustalık.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <motion.a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </motion.a>
              <motion.a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </motion.a>
              <motion.a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-bold text-white mb-6">
              Hızlı Linkler
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#hero" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#menu" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm">
                  Menü
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm">
                  Hikayemiz
                </a>
              </li>
              <li>
                <a href="#reservation" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm">
                  Rezervasyon
                </a>
              </li>
              <li>
                <a href="#order" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm">
                  Sipariş Ver
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-bold text-white mb-6">
              İletişim
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#D4AF37] flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-400 text-sm">
                  Nişantaşı, Valikonağı Cad. No:123<br />
                  34360 İstanbul, Türkiye
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[#D4AF37] flex-shrink-0" size={18} />
                <a href="tel:+902121234567" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm">
                  +90 212 123 45 67
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[#D4AF37] flex-shrink-0" size={18} />
                <a href="mailto:info@sultandoner.com" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm">
                  info@sultandoner.com
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-bold text-white mb-6">
              Çalışma Saatleri
            </h4>
            <ul className="space-y-3">
              <li className="flex justify-between">
                <span className="text-gray-400 text-sm">Pazartesi - Cuma</span>
                <span className="text-white text-sm">11:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-400 text-sm">Cumartesi</span>
                <span className="text-white text-sm">11:00 - 00:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-400 text-sm">Pazar</span>
                <span className="text-white text-sm">12:00 - 23:00</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-lg">
              <p className="text-[#D4AF37] text-sm font-medium">
                🚚 30 dakikada teslimat
              </p>
              <p className="text-gray-500 text-xs mt-1">
                5 km çevresine ücretsiz teslimat
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#D4AF37]/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Sultan Döner. Tüm hakları saklıdır.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-[#D4AF37] transition-colors text-sm">
                Gizlilik Politikası
              </a>
              <a href="#" className="text-gray-500 hover:text-[#D4AF37] transition-colors text-sm">
                Kullanım Şartları
              </a>
              <a href="#" className="text-gray-500 hover:text-[#D4AF37] transition-colors text-sm">
                Çerez Politikası
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}