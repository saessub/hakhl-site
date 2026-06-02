'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, Store, Copy, Check, MessageCircle } from 'lucide-react';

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

type Step = 'cart' | 'checkout' | 'payment';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [step, setStep] = useState<Step>('cart');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const IBAN = 'TR61 0004 6001 3388 8000 2134 55';
  const ACCOUNT_NAME = 'Salih Günaydın';
  const WA_NUMBER = '905541851923';

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = deliveryMethod === 'delivery' ? 25 : 0;
  const total = subtotal + deliveryFee;

  const handleCopyIBAN = () => {
    navigator.clipboard.writeText(IBAN.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildWhatsAppMessage = () => {
    const itemList = cartItems
      .map(item => `• ${item.name} x${item.quantity} — ₺${item.price * item.quantity}`)
      .join('\n');

    const lines = [
      '🛍️ *YENİ SİPARİŞ*',
      '─────────────────',
      '*Ürünler:*',
      itemList,
      '─────────────────',
      `🧾 Ara Toplam: ₺${subtotal}`,
      deliveryMethod === 'delivery' ? `🚚 Teslimat: ₺${deliveryFee}` : '🏪 Alıp Git',
      `💰 *TOPLAM: ₺${total}*`,
      '─────────────────',
      `👤 Ad Soyad: ${name}`,
      `📞 Telefon: ${phone}`,
      deliveryMethod === 'delivery' ? `📍 Adres: ${address}` : '📍 Yöntem: Alıp Git',
      note ? `📝 Not: ${note}` : '',
      '─────────────────',
      '✅ Ödeme IBAN ile yapıldı.',
      'Dekont fotoğrafını bu mesaja ekleyiniz.',
    ].filter(Boolean).join('\n');

    return encodeURIComponent(lines);
  };

  const handleSendWhatsApp = () => {
    const msg = buildWhatsAppMessage();
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
    onClearCart();
    setStep('cart');
    setName(''); setPhone(''); setAddress(''); setNote('');
    onClose();
  };

  const handleGoToPayment = () => {
    if (!name.trim() || !phone.trim() || (deliveryMethod === 'delivery' && !address.trim())) {
      alert('Lütfen tüm zorunlu alanları doldurun.');
      return;
    }
    setStep('payment');
  };

  const handleClose = () => {
    setStep('cart');
    onClose();
  };

  const stepTitle = step === 'cart' ? 'Sepetiniz' : step === 'checkout' ? 'Sipariş Bilgileri' : 'Ödeme';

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
            onClick={handleClose}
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
                <h2 className="text-2xl font-serif font-bold text-white">{stepTitle}</h2>
              </div>
              <button onClick={handleClose} className="p-2 text-gray-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Step indicator */}
            {cartItems.length > 0 && (
              <div className="flex items-center gap-2 px-6 pt-4">
                {['cart', 'checkout', 'payment'].map((s, i) => (
                  <div key={s} className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      step === s ? 'bg-[#D4AF37] text-black' :
                      ['cart','checkout','payment'].indexOf(step) > i ? 'bg-[#D4AF37]/40 text-white' :
                      'bg-gray-800 text-gray-500'
                    }`}>
                      {i + 1}
                    </div>
                    {i < 2 && <div className={`h-px w-8 ${['cart','checkout','payment'].indexOf(step) > i ? 'bg-[#D4AF37]/40' : 'bg-gray-800'}`} />}
                  </div>
                ))}
                <span className="ml-2 text-xs text-gray-500">
                  {step === 'cart' ? 'Sepet' : step === 'checkout' ? 'Bilgiler' : 'Ödeme'}
                </span>
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">

              {/* STEP 1: CART */}
              {step === 'cart' && (
                <>
                  {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <ShoppingBag size={64} className="mb-4 opacity-30" />
                      <p className="text-lg">Sepetiniz boş</p>
                      <p className="text-sm mt-2">Menüden lezzetler ekleyin</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Delivery method */}
                      <div>
                        <label className="text-xs text-gray-400 uppercase tracking-widest mb-3 block">Teslimat Yöntemi</label>
                        <div className="flex gap-3">
                          <button
                            onClick={() => setDeliveryMethod('delivery')}
                            className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border transition-all text-sm ${
                              deliveryMethod === 'delivery'
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                                : 'border-gray-700 text-gray-400 hover:border-gray-600'
                            }`}
                          >
                            <Truck size={16} /> Teslimat (+₺25)
                          </button>
                          <button
                            onClick={() => setDeliveryMethod('pickup')}
                            className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border transition-all text-sm ${
                              deliveryMethod === 'pickup'
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                                : 'border-gray-700 text-gray-400 hover:border-gray-600'
                            }`}
                          >
                            <Store size={16} /> Alıp Git
                          </button>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-3">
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
                              <h4 className="text-white font-medium mb-1 text-sm">{item.name}</h4>
                              <p className="text-[#D4AF37] font-bold text-sm">₺{item.price} / adet</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1 text-gray-400 hover:text-white transition-colors">
                                <Minus size={14} />
                              </button>
                              <span className="text-white w-5 text-center text-sm font-bold">{item.quantity}</span>
                              <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 text-gray-400 hover:text-white transition-colors">
                                <Plus size={14} />
                              </button>
                              <button onClick={() => onRemoveItem(item.id)} className="p-1 text-red-500 hover:text-red-400 ml-1 transition-colors">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* STEP 2: CHECKOUT */}
              {step === 'checkout' && (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs text-gray-400 uppercase tracking-widest mb-2 block">Ad Soyad *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="Adınız Soyadınız"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 uppercase tracking-widest mb-2 block">Telefon *</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="05XX XXX XX XX"
                    />
                  </div>
                  {deliveryMethod === 'delivery' && (
                    <div>
                      <label className="text-xs text-gray-400 uppercase tracking-widest mb-2 block">Teslimat Adresi *</label>
                      <textarea
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                        className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                        rows={3}
                        placeholder="Mahalle, cadde, bina no, daire..."
                      />
                    </div>
                  )}
                  <div>
                    <label className="text-xs text-gray-400 uppercase tracking-widest mb-2 block">Sipariş Notu <span className="text-gray-600 normal-case">(opsiyonel)</span></label>
                    <textarea
                      value={note}
                      onChange={e => setNote(e.target.value)}
                      className="w-full p-4 bg-black/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                      rows={2}
                      placeholder="Ekstra istek, alerji bilgisi..."
                    />
                  </div>

                  {/* Order Summary */}
                  <div className="p-4 bg-black/40 rounded-lg border border-gray-800 space-y-2">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">Sipariş Özeti</p>
                    {cartItems.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-300">{item.name} x{item.quantity}</span>
                        <span className="text-white">₺{item.price * item.quantity}</span>
                      </div>
                    ))}
                    <div className="border-t border-gray-700 pt-2 mt-2 space-y-1">
                      <div className="flex justify-between text-sm text-gray-400">
                        <span>Ara Toplam</span><span>₺{subtotal}</span>
                      </div>
                      {deliveryMethod === 'delivery' && (
                        <div className="flex justify-between text-sm text-gray-400">
                          <span>Teslimat</span><span>₺{deliveryFee}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-bold text-white pt-1">
                        <span>Toplam</span><span className="text-[#D4AF37]">₺{total}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: PAYMENT */}
              {step === 'payment' && (
                <div className="space-y-5">
                  <div className="p-5 bg-[#D4AF37]/5 border border-[#D4AF37]/30 rounded-xl space-y-4">
                    <p className="text-xs text-[#D4AF37] uppercase tracking-widest font-bold">Ödeme Bilgileri</p>

                    <div>
                      <p className="text-xs text-gray-500 mb-1">Hesap Sahibi</p>
                      <p className="text-white font-semibold">{ACCOUNT_NAME}</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 mb-1">IBAN</p>
                      <div className="flex items-center gap-3">
                        <p className="text-white font-mono text-sm tracking-wider flex-1">{IBAN}</p>
                        <button
                          onClick={handleCopyIBAN}
                          className="p-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/20 transition-all"
                        >
                          {copied ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                      </div>
                    </div>

                    <div className="border-t border-[#D4AF37]/20 pt-3">
                      <p className="text-xs text-gray-500 mb-1">Ödenecek Tutar</p>
                      <p className="text-3xl font-bold text-[#D4AF37]">₺{total}</p>
                    </div>
                  </div>

                  {/* Steps */}
                  <div className="space-y-3">
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Nasıl Tamamlanır?</p>
                    {[
                      { n: '1', text: 'IBAN\'ı kopyalayın ve bankacılık uygulamanızdan transfer yapın.' },
                      { n: '2', text: `Açıklama kısmına "${name}" yazın.` },
                      { n: '3', text: 'Aşağıdaki butona basın, WhatsApp açılacak. Sipariş detayları hazır gelecek.' },
                      { n: '4', text: 'Dekont fotoğrafını o mesaja ekleyip gönderin. Siparişiniz onaylanacak.' },
                    ].map(step => (
                      <div key={step.n} className="flex gap-3 items-start">
                        <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] text-xs font-bold flex-shrink-0 mt-0.5">
                          {step.n}
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">{step.text}</p>
                      </div>
                    ))}
                  </div>

                  {/* Order recap */}
                  <div className="p-4 bg-black/40 rounded-lg border border-gray-800 space-y-1">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Sipariş Detayı</p>
                    {cartItems.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-400">{item.name} x{item.quantity}</span>
                        <span className="text-white">₺{item.price * item.quantity}</span>
                      </div>
                    ))}
                    <div className="border-t border-gray-700 pt-2 mt-1 flex justify-between font-bold">
                      <span className="text-gray-300">Toplam</span>
                      <span className="text-[#D4AF37]">₺{total}</span>
                    </div>
                    <div className="text-xs text-gray-500 pt-1">
                      <span>{deliveryMethod === 'delivery' ? `🚚 Teslimat → ${address}` : '🏪 Alıp Git'}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-[#D4AF37]/20 p-6 space-y-3">
                {step === 'cart' && (
                  <>
                    <div className="flex justify-between text-xl font-bold text-white pb-2">
                      <span>Toplam</span>
                      <span className="text-[#D4AF37]">₺{total}</span>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setStep('checkout')}
                        className="flex-1 btn-orange py-4 text-center font-bold"
                      >
                        Devam Et
                      </button>
                      <button
                        onClick={onClearCart}
                        className="px-5 py-4 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 transition-colors rounded-lg"
                      >
                        Temizle
                      </button>
                    </div>
                  </>
                )}

                {step === 'checkout' && (
                  <div className="flex gap-3">
                    <button
                      onClick={handleGoToPayment}
                      className="flex-1 btn-orange py-4 text-center font-bold"
                    >
                      Ödemeye Geç
                    </button>
                    <button
                      onClick={() => setStep('cart')}
                      className="px-5 py-4 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 transition-colors rounded-lg"
                    >
                      Geri
                    </button>
                  </div>
                )}

                {step === 'payment' && (
                  <div className="flex gap-3">
                    <button
                      onClick={handleSendWhatsApp}
                      className="flex-1 flex items-center justify-center gap-2 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg transition-all"
                    >
                      <MessageCircle size={20} />
                      Ödedim, Dekont Gönder
                    </button>
                    <button
                      onClick={() => setStep('checkout')}
                      className="px-5 py-4 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 transition-colors rounded-lg"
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