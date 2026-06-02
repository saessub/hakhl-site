'use client';

import { motion } from 'framer-motion';
import { Award, ChefHat, Leaf, Clock } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-[#121212] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl transform -translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-gold-gradient mb-4">
            Hikayemiz
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Geleneksel lezzetleri modern dokunuşlarla buluşturan bir yolculuk
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1561651823-34feb02250e4?w=800&q=80')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-[#D4AF37]/30 rounded-lg" />
            <div className="absolute -top-6 -left-6 w-48 h-48 border-2 border-[#D4AF37]/30 rounded-lg" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-serif font-bold text-white mb-4">
                Sultan Döner'in Hikayesi
              </h3>
              <p className="text-gray-400 leading-relaxed">
                1985 yılında İstanbul'un kalbinde başlayan yolculuğumuz, üç nesildir 
                devam eden bir lezzet mirası. Dedemiz Mehmet Usta'nın "en iyisini yap" 
                felsefesi, bugün hala mutfağımızın temel prensibi.
              </p>
            </div>

            <div>
              <p className="text-gray-400 leading-relaxed">
                Her gün taze olarak seçtiğimiz etler, özel marine sosumuzla 24 saat 
                dinlendiriliyor. Geleneksel yöntemlerle pişirilen dönerimiz, 
                yıllar içinde mükemmelleştirdiğimiz tekniklerle servis ediliyor.
              </p>
            </div>

            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-4xl font-serif font-bold text-[#D4AF37] mb-2">38</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">Yıllık Deneyim</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif font-bold text-[#D4AF37] mb-2">500K+</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">Mutlu Müşteri</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif font-bold text-[#D4AF37] mb-2">15</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">Ödül</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <motion.div
            whileHover={{ y: -10 }}
            className="premium-card p-8 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
              <Award className="text-[#D4AF37]" size={32} />
            </div>
            <h4 className="text-xl font-serif font-bold text-white mb-3">
              Ödüllü Lezzet
            </h4>
            <p className="text-gray-400 text-sm">
              İstanbul'un en iyi dönercisi seçildik
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="premium-card p-8 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
              <ChefHat className="text-[#D4AF37]" size={32} />
            </div>
            <h4 className="text-xl font-serif font-bold text-white mb-3">
              Usta Eller
            </h4>
            <p className="text-gray-400 text-sm">
              30 yıllık deneyime sahip şefler
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="premium-card p-8 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
              <Leaf className="text-[#D4AF37]" size={32} />
            </div>
            <h4 className="text-xl font-serif font-bold text-white mb-3">
              Taze Malzemeler
            </h4>
            <p className="text-gray-400 text-sm">
              Günlük taze yerel ürünler
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="premium-card p-8 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
              <Clock className="text-[#D4AF37]" size={32} />
            </div>
            <h4 className="text-xl font-serif font-bold text-white mb-3">
              24 Saat Marine
            </h4>
            <p className="text-gray-400 text-sm">
              Özel soslarla uzun marine süreci
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}