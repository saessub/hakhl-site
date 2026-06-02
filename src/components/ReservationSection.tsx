'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, CheckCircle, Phone, MapPin, Star } from 'lucide-react';

export default function ReservationSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', date: '', time: '', guests: '2', notes: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="reservation" className="py-24 px-6 bg-[#0A0A0A] relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF6B00]/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-gold-gradient mb-4">
            Rezervasyon
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Özel günleriniz ve buluşmalarınız için masanızı önceden ayırtın
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="premium-card p-12 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="text-[#D4AF37]" size={40} />
                </div>
                <h3 className="text-3xl font-serif font-bold text-white mb-4">
                  Rezervasyonunuz Onaylandı!
                </h3>
                <p className="text-gray-400">
                  Sizi aramızda görmekten mutluluk duyacağız.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="premium-card p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm text-gray-400 uppercase tracking-widest mb-3">
                      Adınız Soyadınız
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="Adınız Soyadınız"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm text-gray-400 uppercase tracking-widest mb-3">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="05XX XXX XX XX"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Date */}
                  <div>
                    <label className="block text-sm text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Calendar size={16} />
                      Tarih
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-sm text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Clock size={16} />
                      Saat
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white focus:border-[#D4AF37] focus:outline-none transition-colors"
                    >
                      <option value="">Seçiniz</option>
                      <option value="12:00">12:00</option>
                      <option value="13:00">13:00</option>
                      <option value="14:00">14:00</option>
                      <option value="18:00">18:00</option>
                      <option value="19:00">19:00</option>
                      <option value="20:00">20:00</option>
                      <option value="21:00">21:00</option>
                      <option value="22:00">22:00</option>
                    </select>
                  </div>
                </div>

                {/* Guests */}
                <div>
                  <label className="block text-sm text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Users size={16} />
                    Kişi Sayısı
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white focus:border-[#D4AF37] focus:outline-none transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>{num} Kişi</option>
                    ))}
                    <option value="10+">10+ Kişi (Özel organizasyon)</option>
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm text-gray-400 uppercase tracking-widest mb-3">
                    Özel Notlar
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                    placeholder="Özel isteklerinizi belirtin (doğum günü, yıldönümü vb.)"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full btn-gold py-4 text-lg"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Rezervasyon Yap
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Contact Info */}
            <div className="premium-card p-6">
              <h3 className="text-xl font-serif font-bold text-white mb-6">
                İletişim Bilgileri
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#D4AF37]" size={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-widest mb-1">Telefon</p>
                    <a href="tel:+902121234567" className="text-white hover:text-[#D4AF37] transition-colors">
                      +90 212 123 45 67
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#D4AF37]" size={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-widest mb-1">Adres</p>
                    <p className="text-white">
                      Nişantaşı, İstanbul<br />
                      Türkiye
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="premium-card p-6">
              <h3 className="text-xl font-serif font-bold text-white mb-6">
                Çalışma Saatleri
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Pazartesi - Cuma</span>
                  <span className="text-white">11:00 - 23:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Cumartesi</span>
                  <span className="text-white">11:00 - 00:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Pazar</span>
                  <span className="text-white">12:00 - 23:00</span>
                </div>
              </div>
            </div>

            {/* Special Events */}
            <div className="premium-card p-6 bg-gradient-to-br from-[#D4AF37]/10 to-[#FF6B00]/10 border-[#D4AF37]/30">
              <div className="flex items-center gap-2 mb-4">
                <Star className="text-[#D4AF37]" size={20} />
                <h3 className="text-xl font-serif font-bold text-white">
                  Özel Organizasyonlar
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Doğum günü, yıldönümü, iş yemekleri ve diğer özel günleriniz 
                için grup rezervasyonu yapabilir, menü özelleştirme seçeneklerimizden 
                faydalanabilirsiniz.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}