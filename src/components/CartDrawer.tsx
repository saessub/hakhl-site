'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard, Truck, Store } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [showCheckout, setShowCheckout] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = deliveryMethod === 'delivery' ? 25 : 0;
  const total = subtotal + deliveryFee;

  const handleSubmitOrder = () => {
    alert('Siparişiniz alındı! Teşekkür ederiz.');
    onClearCart();
    setShowCheckout(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#121212] border-l border-[#D4AF37]/30 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#D4AF37]/20">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-[#D4AF37]" size={24} />
                <h2 className="text-2xl font-serif font-bold text-white">
                  Sepetiniz
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <ShoppingBag size={64} className="mb-4 opacity-30" />
                  <p className="text-lg">Sepetiniz boş</p>
                  <p className="text-sm mt-2">Menüden lezzetler ekleyin</p>
                </div>
              ) : showCheckout ? (
                /* Checkout Form */
                <div className="space-y-6">
                  {/* Delivery Method */}
                  <div>
                    <label className="text-sm text-gray-400 uppercase tracking-widest mb-3 block">
                      Teslimat Yöntemi
                    </label>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setDeliveryMethod('delivery')}
                        className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-lg border transition-all ${
                          deliveryMethod === 'delivery'
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                            : 'border-gray-700 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <Truck size={20} />
                        <span>Teslimat</span>
                      </button>
                      <button
                        onClick={() => setDeliveryMethod('pickup')}
                        className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-lg border transition-all ${
                          deliveryMethod === 'pickup'
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                            : 'border-gray-700 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <Store size={20} />
                        <span>Alıp Git</span>
                      </button>
                    </div>
                  </div>

                  {/* Delivery Address */}
                  {deliveryMethod === 'delivery' && (
                    <div>
                      <label className="text-sm text-gray-400 uppercase tracking-widest mb-3 block">
                        Teslimat Adresi
                      </label>
                      <textarea
                        className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                        rows={3}
                        placeholder="Adresinizi girin..."
                      />
                    </div>
                  )}

                  {/* Contact Info */}
                  <div>
                    <label className="text-sm text-gray-400 uppercase tracking-widest mb-3 block">
                      İletişim Bilgileri
                    </label>
                    <input
                      type="text"
                      className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors mb-3"
                      placeholder="Adınız Soyadınız"
                    />
                    <input
                      type="tel"
                      className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="Telefon Numaranız"
                    />
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="text-sm text-gray-400 uppercase tracking-widest mb-3 block">
                      Ödeme Yöntemi
                    </label>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 p-4 bg-black/50 border border-gray-700 rounded-lg cursor-pointer hover:border-[#D4AF37] transition-colors">
                        <input type="radio" name="payment" defaultChecked className="text-[#D4AF37]" />
                        <CreditCard size={20} className="text-gray-400" />
                        <span className="text-gray-300">Kapıda Ödeme (Nakit/Kart)</span>
                      </label>
                      <label className="flex items-center gap-3 p-4 bg-black/50 border border-gray-700 rounded-lg cursor-pointer hover:border-[#D4AF37] transition-colors">
                        <input type="radio" name="payment" className="text-[#D4AF37]" />
                        <span className="text-gray-300">Online Ödeme</span>
                      </label>
                    </div>
                  </div>
                </div>
              ) : (
                /* Cart Items */
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="flex gap-4 p-4 bg-black/30 rounded-lg border border-gray-800"
                    >
                      <div className="flex-1">
                        <h4 className="text-white font-medium mb-1">{item.name}</h4>
                        <p className="text-[#D4AF37] font-bold">₺{item.price}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-gray-400 hover:text-white transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="text-white w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-gray-400 hover:text-white transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1 text-red-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-[#D4AF37]/20 p-6 space-y-4">
                {!showCheckout ? (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between text-gray-400">
                        <span>Ara Toplam</span>
                        <span>₺{subtotal}</span>
                      </div>
                      {deliveryMethod === 'delivery' && (
                        <div className="flex justify-between text-gray-400">
                          <span>Teslimat Ücreti</span>
                          <span>₺{deliveryFee}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-xl font-bold text-white pt-2 border-t border-gray-800">
                        <span>Toplam</span>
                        <span className="text-[#D4AF37]">₺{total}</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowCheckout(true)}
                        className="flex-1 btn-orange py-4 text-center"
                      >
                        Siparişi Tamamla
                      </button>
                      <button
                        onClick={onClearCart}
                        className="px-6 py-4 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 transition-colors rounded-lg"
                      >
                        Temizle
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex gap-3">
                    <button
                      onClick={handleSubmitOrder}
                      className="flex-1 btn-orange py-4 text-center"
                    >
                      Siparişi Onayla
                    </button>
                    <button
                      onClick={() => setShowCheckout(false)}
                      className="px-6 py-4 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 transition-colors rounded-lg"
                    >
                      Geri
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}