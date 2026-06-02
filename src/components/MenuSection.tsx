'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ShoppingBag } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  ingredients: string[];
}

interface CartItem extends MenuItem {
  quantity: number;
}

const menuItems: MenuItem[] = [
  // Dürümler
  {
    id: 1,
    name: "Sultan Special Dürüm",
    description: "Özel marine edilmiş dana eti, taze sebzeler, özel sos",
    price: 185,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "dürümler",
    ingredients: ["Dana eti", "Lavaş", "Marul", "Domates", "Soğan", "Özel sos"]
  },
  {
    id: 2,
    name: "Klasik Döner Dürüm",
    description: "Geleneksel lezzet, dana-kuzu karışık et",
    price: 145,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "dürümler",
    ingredients: ["Dana-kuzu eti", "Lavaş", "Marul", "Domates", "Turşu"]
  },
  {
    id: 3,
    name: "Tavuk Dürüm",
    description: "Izgara tavuk göğsü, hafif ve sağlıklı",
    price: 125,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "dürümler",
    ingredients: ["Tavuk göğsü", "Lavaş", "Marul", "Domates", "Yoğurtlu sos"]
  },
  
  // Yan Lezzetler
  {
    id: 4,
    name: "Porsiyon Döner",
    description: "Et döner, pilav, salata ve turşu ile",
    price: 220,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "yan-lezzetler",
    ingredients: ["Döner eti", "Pilav", "Salata", "Turşu", "Pide"]
  },
  {
    id: 5,
    name: "Döner Tabağı",
    description: "Karışık döner, meze tabağı, taze yeşillik",
    price: 280,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "yan-lezzetler",
    ingredients: ["Karışık et", "Meze", "Yeşillik", "Pide", "Soslar"]
  },
  {
    id: 6,
    name: "Ciğer Dürüm",
    description: "Taze kuzu ciğeri, özel baharatlar",
    price: 165,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "yan-lezzetler",
    ingredients: ["Kuzu ciğeri", "Lavaş", "Maydanoz", "Soğan", "Baharatlar"]
  },
  
  // İçecekler
  {
    id: 7,
    name: "Sultan Kola",
    description: "Markamıza özel cam şişede buzlu kola",
    price: 45,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "içecekler",
    ingredients: ["Cam şişe", "Buz", "Limon dilimi"]
  },
  {
    id: 8,
    name: "Ayran",
    description: "Ev yapımı, köpüklü ayran",
    price: 25,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "içecekler",
    ingredients: ["Yoğurt", "Su", "Tuz"]
  },
  {
    id: 9,
    name: "Şalgam",
    description: "Adana usulü, acılı veya acısız",
    price: 35,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "içecekler",
    ingredients: ["Şalgam suyu", "Turşu suyu", "Buz"]
  },
  
  // Tatlılar
  {
    id: 10,
    name: "Künefe",
    description: "Sıcak, şerbetli, fıstıklı künefe",
    price: 95,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "tatlılar",
    ingredients: ["Kadayıf", "Peynir", "Şerbet", "Fıstık"]
  },
  {
    id: 11,
    name: "Sütlaç",
    description: "Fırınlanmış, tarçınlı sütlaç",
    price: 55,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "tatlılar",
    ingredients: ["Süt", "Pirinç", "Şeker", "Tarçın"]
  },
  {
    id: 12,
    name: "Baklava (4 adet)",
    description: "Antep fıstıklı, özel baklava",
    price: 120,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80",
    category: "tatlılar",
    ingredients: ["Yufka", "Fıstık", "Şerbet", "Tereyağı"]
  }
];

const categories = [
  { id: "dürümler", name: "Dürümler" },
  { id: "yan-lezzetler", name: "Yan Lezzetler" },
  { id: "içecekler", name: "İçecekler" },
  { id: "tatlılar", name: "Tatlılar" }
];

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState("dürümler");

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 px-6 bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-gold-gradient mb-4">
            Menümüz
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            En taze malzemelerle, ustalıkla hazırlanmış lezzetlerimiz
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg text-sm uppercase tracking-widest transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-[#D4AF37] text-black font-bold'
                  : 'bg-transparent border border-[#D4AF37]/30 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAddToCart={onAddToCart}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function MenuItemCard({ item, onAddToCart }: { item: MenuItem; onAddToCart: (item: MenuItem) => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="premium-card group overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: `url('${item.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-serif font-bold text-white mb-1">
            {item.name}
          </h3>
          <p className="text-sm text-gray-300 line-clamp-2">
            {item.description}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Ingredients */}
        <div className="flex flex-wrap gap-2 mb-4">
          {item.ingredients.slice(0, 4).map((ingredient, idx) => (
            <span
              key={idx}
              className="text-xs px-2 py-1 bg-white/5 border border-white/10 rounded text-gray-400"
            >
              {ingredient}
            </span>
          ))}
        </div>

        {/* Price & Add Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-[#D4AF37]">
            ₺{item.price}
          </span>
          <motion.button
            onClick={() => onAddToCart(item)}
            className="flex items-center gap-2 px-4 py-2 bg-[#FF6B00] text-white rounded-lg hover:bg-[#E65100] transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus size={16} />
            Ekle
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}